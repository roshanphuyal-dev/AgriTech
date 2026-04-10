import express from "express";
import { createServer } from "http";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const POSTGRES_URL =
  process.env.DATABASE_PUBLIC_URL ??
  process.env.POSTGRES_URL ??
  process.env.POSTGRES_URI ??
  null;

type QueryResult = {
  rows: { [key: string]: unknown }[];
  rowCount: number;
};

type PoolLike = {
  query: (text: string, values?: unknown[]) => Promise<QueryResult>;
};

const categoricalFields = [
  "business_location",
  "sourcing_direct_mode",
  "sourcing_consistency",
  "pricing_official_source",
  "payments_credit_use",
  "payments_escrow_trust",
  "tech_smartphone",
  "tech_voice_preference",
  "tech_connectivity",
  "tech_language",
  "platform_use",
  "platform_tracking_help",
  "monetization_reliability",
  "monetization_pricing",
];

const checkboxFields = [
  "payments_methods",
  "tech_apps",
  "platform_features",
];

const numericFields = [
  "business_daily_volume",
  "business_experience_years",
  "business_staff_count",
  "logistics_spoilage",
];

const SURVEY_TABLE = "survey_responses";

let pool: PoolLike | null = null;

async function initPostgresPool(): Promise<PoolLike | null> {
  if (!POSTGRES_URL) {
    console.warn("Postgres connection information is missing; survey storage is disabled.");
    return null;
  }

  try {
    const { Pool } = await import("pg");
    const pgPool = new Pool({
      connectionString: POSTGRES_URL,
      ssl: {
        rejectUnauthorized: false,
      },
    });
    return pgPool as PoolLike;
  } catch (error) {
    console.error("Unable to initialize Postgres pool", error);
    return null;
  }
}

async function ensureSurveyTable() {
  if (!pool) {
    return;
  }

  await pool.query(
    `
    CREATE TABLE IF NOT EXISTS ${SURVEY_TABLE} (
      id SERIAL PRIMARY KEY,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      responses JSONB NOT NULL
    );
  `
  );
}

function respondWithDbMissing(res: express.Response) {
  res.status(503).json({
    ok: false,
    error: "Database connection is not configured; enable POSTGRES_URI or DATABASE_PUBLIC_URL.",
  });
}

async function startServer() {
  pool = await initPostgresPool();
  if (pool) {
    await ensureSurveyTable();
  }

  const app = express();
  const server = createServer(app);

  app.use(express.json({ limit: "1mb" }));

  const staticPath =
    process.env.NODE_ENV === "production"
      ? path.resolve(__dirname, "public")
      : path.resolve(__dirname, "..", "dist", "public");

  app.use(express.static(staticPath));

  app.post("/api/survey", async (req, res) => {
    if (!pool) {
      respondWithDbMissing(res);
      return;
    }

    try {
      const payload = req.body ?? {};
      const responses = payload.responses ?? {};
      await pool.query(
        `INSERT INTO ${SURVEY_TABLE} (responses) VALUES ($1::jsonb)`,
        [responses]
      );
      res.status(201).json({ ok: true });
    } catch (error) {
      console.error("Failed to store survey", error);
      res.status(500).json({ ok: false, error: "Could not save survey responses" });
    }
  });

  app.get("/api/survey/responses", async (req, res) => {
    if (!pool) {
      respondWithDbMissing(res);
      return;
    }

    const limit = Math.min(200, Math.max(5, Number(req.query?.limit ?? 20)));
    const offset = Math.max(0, Number(req.query?.offset ?? 0));

    try {
      const result = await pool.query(
        `SELECT id, created_at, responses FROM ${SURVEY_TABLE} ORDER BY created_at DESC LIMIT $1 OFFSET $2`,
        [limit, offset]
      );
      res.json({ ok: true, rows: result.rows });
    } catch (error) {
      console.error("Failed to read responses", error);
      res.status(500).json({ ok: false, error: "Could not read survey responses" });
    }
  });

  app.get("/api/survey/analytics", async (req, res) => {
    if (!pool) {
      respondWithDbMissing(res);
      return;
    }

    try {
      const result = await pool.query(
        `SELECT id, created_at, responses FROM ${SURVEY_TABLE} ORDER BY created_at DESC`
      );

      const categoricalStats: Record<string, Record<string, number>> = {};
      categoricalFields.forEach((field) => {
        categoricalStats[field] = {};
      });

      const checkboxStats: Record<string, Record<string, number>> = {};
      checkboxFields.forEach((field) => {
        checkboxStats[field] = {};
      });

      const numericStats: Record<
        string,
        { sum: number; min: number; max: number; count: number }
      > = {};
      numericFields.forEach((field) => {
        numericStats[field] = {
          sum: 0,
          min: Number.POSITIVE_INFINITY,
          max: Number.NEGATIVE_INFINITY,
          count: 0,
        };
      });

      const incOption = (bucket: Record<string, number>, key: string) => {
        const normalized = key?.toString().trim() || "Unspecified";
        bucket[normalized] = (bucket[normalized] ?? 0) + 1;
      };

      for (const row of result.rows) {
        const responses = (row.responses ?? {}) as Record<string, unknown>;

        categoricalFields.forEach((field) => {
          const value = responses[field];
          if (typeof value === "string" && value.trim()) {
            incOption(categoricalStats[field], value);
          } else {
            incOption(categoricalStats[field], "Unspecified");
          }
        });

        checkboxFields.forEach((field) => {
          const raw = responses[field];
          if (Array.isArray(raw)) {
            raw.forEach((option) => incOption(checkboxStats[field], String(option)));
          } else if (typeof raw === "string" && raw.trim()) {
            incOption(checkboxStats[field], raw);
          }
        });

        numericFields.forEach((field) => {
          const raw = responses[field];
          const parsed =
            typeof raw === "string"
              ? parseFloat(raw.replace(/,/g, ""))
              : typeof raw === "number"
              ? raw
              : Number.NaN;

          if (!Number.isNaN(parsed)) {
            const stat = numericStats[field];
            stat.sum += parsed;
            stat.count += 1;
            stat.min = Math.min(stat.min, parsed);
            stat.max = Math.max(stat.max, parsed);
          }
        });
      }

      const numericSummary = Object.fromEntries(
        Object.entries(numericStats).map(([field, stat]) => {
          const hasData = stat.count > 0;
          return [
            field,
            {
              min: hasData ? stat.min : 0,
              max: hasData ? stat.max : 0,
              avg: hasData ? stat.sum / stat.count : 0,
              count: stat.count,
            },
          ];
        })
      );

      const samples = result.rows.slice(0, 5).map((row) => ({
        id: row.id,
        created_at: row.created_at,
        responses: row.responses,
      }));

      res.json({
        ok: true,
        total: result.rowCount,
        categorical: categoricalStats,
        checkboxes: checkboxStats,
        numeric: numericSummary,
        samples,
      });
    } catch (error) {
      console.error("Failed to compute analytics", error);
      res.status(500).json({ ok: false, error: "Could not calculate analytics" });
    }
  });

  app.get("*", (_req, res) => {
    res.sendFile(path.join(staticPath, "index.html"));
  });

  const port = process.env.PORT || 3000;

  server.listen(port, () => {
    console.log(`Server running on http://localhost:${port}/`);
  });
}

startServer().catch(console.error);

import { useEffect, useMemo, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";
import { Link } from "wouter";

type AnalyticsPayload = {
  total: number;
  categorical: Record<string, Record<string, number>>;
  checkboxes: Record<string, Record<string, number>>;
  numeric: Record<string, { min: number; max: number; avg: number; count: number }>;
  samples: { id: number; created_at: string; responses: Record<string, unknown> }[];
};

const fieldLabels: Record<string, string> = {
  business_location: "Operating base",
  sourcing_direct_mode: "Sourcing mode",
  sourcing_consistency: "Supply consistency",
  pricing_official_source: "Official price references",
  payments_credit_use: "Credit usage",
  payments_escrow_trust: "Escrow trust",
  tech_smartphone: "Smartphone use",
  tech_voice_preference: "Voice preferred",
  tech_connectivity: "Connectivity quality",
  tech_language: "Language preference",
  platform_use: "Platform interest",
  platform_tracking_help: "Truck tracking",
  monetization_reliability: "Pay for reliability",
  monetization_pricing: "Pricing model preference",
  payments_methods: "Payment methods",
  tech_apps: "Apps used",
  platform_features: "Desired feature set",
  business_daily_volume: "Daily volume (quintals/tons)",
  business_experience_years: "Years in business",
  business_staff_count: "Staff count",
  logistics_spoilage: "Spoilage per 100kg",
};

function CategoryCard({
  label,
  data,
  total,
}: {
  label: string;
  data: Record<string, number>;
  total: number;
}) {
  const entries = useMemo(
    () =>
      Object.entries(data).sort((a, b) => b[1] - a[1]).slice(0, 6),
    [data]
  );

  return (
    <Card className="border border-slate-200 bg-white shadow-none">
      <CardHeader className="space-y-1">
        <CardTitle className="text-lg text-slate-900">{label}</CardTitle>
        <CardDescription className="text-xs text-slate-500">
          {total} responses considered
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        {entries.map(([option, count]) => {
          const percent = total ? Math.round((count / total) * 100) : 0;
          return (
            <div key={option} className="space-y-1">
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span>{option}</span>
                <span>{count} ({percent}%)</span>
              </div>
            <div className="h-2 rounded-full bg-slate-200">
              <div
                className="h-2 rounded-full bg-emerald-500"
                style={{ width: `${Math.min(percent, 100)}%` }}
              />
            </div>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}

export default function Analytics() {
  const [analytics, setAnalytics] = useState<AnalyticsPayload | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setLoading(true);
    setError("");

    fetch("/api/survey/analytics")
      .then(async (res) => {
        if (!res.ok) {
          throw new Error("Unable to load analytics");
        }
        const payload = (await res.json()) as AnalyticsPayload;
        setAnalytics(payload);
      })
      .catch((err) => setError(err instanceof Error ? err.message : "Unable to load analytics"))
      .finally(() => setLoading(false));
  }, []);

  const sampleNotes = useMemo(() => {
    if (!analytics) {
      return [];
    }
    return analytics.samples.slice(0, 3).map((sample) => {
      return {
        id: sample.id,
        when: new Date(sample.created_at).toLocaleString(),
        note: String(sample.responses.platform_convince ?? "—"),
      };
    });
  }, [analytics]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-slate-100 py-10">
      <main className="mx-auto w-full max-w-6xl space-y-8 px-4">
        <section className="space-y-2 text-center text-slate-900">
          <p className="text-xs uppercase tracking-[0.4em] text-emerald-500">Nepal Agri-Commerce Platform</p>
          <h1 className="text-4xl font-semibold">Survey analytics</h1>
          <p className="text-sm text-slate-600">
            Visual summaries based on all responses recorded through the survey API.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Button asChild size="lg" variant="outline" className="rounded-full border-slate-700 px-5 text-sm">
              <Link href="/survey">Back to survey</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="rounded-full border-slate-700 px-5 text-sm">
              <Link href="/responses">Responses list</Link>
            </Button>
          </div>
        </section>

        <Card className="rounded-[32px] border border-slate-200 bg-white shadow-2xl">
          <CardHeader>
            <CardTitle className="text-2xl text-white">Analytics dashboard</CardTitle>
            <CardDescription className="text-slate-400">
              Mixed dive into categorical distributions, checkbox adoption, and numeric summaries.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {loading ? (
              <div className="flex items-center justify-center">
                <Loader2 className="animate-spin text-slate-500" />
              </div>
            ) : error ? (
              <p className="text-center text-sm text-amber-600">{error}</p>
            ) : analytics ? (
              <div className="space-y-6">
                <div className="grid gap-4 md:grid-cols-3">
                  <Card className="border border-slate-200 bg-slate-50 shadow-none">
                    <CardHeader>
                      <CardTitle className="text-lg text-slate-900">Total responses</CardTitle>
                      <CardDescription className="text-slate-500">Updates in real time</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <p className="text-4xl font-semibold text-slate-900">{analytics.total}</p>
                    </CardContent>
                  </Card>
                  {Object.entries(analytics.numeric).map(([key, stats]) => (
                    <Card
                      key={`numeric-${key}`}
                      className="border border-slate-200 bg-gradient-to-br from-white via-slate-50 to-slate-50 shadow-none"
                    >
                      <CardHeader>
                        <CardTitle className="text-base text-slate-900">{fieldLabels[key] ?? key}</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-1 text-sm text-slate-600">
                          <p>Min: {stats.min}</p>
                          <p>Avg: {stats.avg.toFixed(1)}</p>
                          <p>Max: {stats.max}</p>
                          <p>Count: {stats.count}</p>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  {Object.entries(analytics.categorical).map(([key, payload]) => (
                    <CategoryCard
                      key={`cat-${key}`}
                      label={fieldLabels[key] ?? key}
                      data={payload}
                      total={analytics.total}
                    />
                  ))}
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  {Object.entries(analytics.checkboxes).map(([key, payload]) => (
                    <CategoryCard
                      key={`chk-${key}`}
                      label={fieldLabels[key] ?? key}
                      data={payload}
                      total={analytics.total}
                    />
                  ))}
                </div>

                {sampleNotes.length > 0 && (
                  <Card className="border border-slate-200 bg-white shadow-none">
                    <CardHeader>
                      <CardTitle className="text-lg text-slate-900">Recent insights</CardTitle>
                      <CardDescription className="text-slate-500">Early qualifiers from the open comments</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4 text-sm text-slate-700">
                      {sampleNotes.map((sample) => (
                        <div key={sample.id} className="rounded-2xl border border-slate-200 bg-slate-50 p-3">
                          <p className="text-xs uppercase tracking-[0.4em] text-slate-500">#{sample.id} · {sample.when}</p>
                          <p className="mt-2 text-sm text-slate-800">{sample.note}</p>
                        </div>
                      ))}
                    </CardContent>
                  </Card>
                )}
              </div>
            ) : (
              <p className="text-center text-sm text-slate-500">No analytics available yet.</p>
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  );
}

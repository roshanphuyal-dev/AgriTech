import { useCallback, useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2 } from "lucide-react";
import { Link } from "wouter";

type ResponseRecord = {
  id: number;
  created_at: string;
  responses: Record<string, unknown>;
};

const previewFields: { key: string; label: string }[] = [
  { key: "business_commodities", label: "Commodities" },
  { key: "sourcing_primary_origin", label: "Source" },
  { key: "logistics_spoilage", label: "Spoilage (kg)" },
  { key: "payments_methods", label: "Payment channels" },
];

function formatValue(value: unknown) {
  if (Array.isArray(value)) {
    return value.join(", ") || "—";
  }
  if (typeof value === "string") {
    return value || "—";
  }
  if (typeof value === "number") {
    return value.toString();
  }
  return "—";
}

export default function Responses() {
  const [records, setRecords] = useState<ResponseRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadResponses = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/survey/responses?limit=20");
      if (!response.ok) {
        throw new Error("Unable to load responses");
      }
      const payload = await response.json();
      setRecords((payload?.rows ?? []) as ResponseRecord[]);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to load responses");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadResponses();
  }, [loadResponses]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-slate-100 py-10">
      <main className="mx-auto w-full max-w-6xl space-y-8 px-4">
        <section className="space-y-2 text-center text-slate-900">
          <p className="text-xs uppercase tracking-[0.4em] text-emerald-500">Nepal Agri-Commerce Platform</p>
          <h1 className="text-4xl font-semibold">Recorded survey responses</h1>
          <p className="text-sm text-slate-600">
            Browse the latest 20 submissions collected via the Gemini wholesaler research survey.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Button asChild size="lg" variant="outline" className="rounded-full border-slate-700 px-5 text-sm">
              <Link href="/survey">Back to survey</Link>
            </Button>
            <Button variant="ghost" onClick={loadResponses} className="rounded-full px-5 text-sm">
              <Loader2 className="size-4" /> Refresh
            </Button>
          </div>
        </section>

        <Card className="rounded-[32px] border border-slate-200 bg-white shadow-2xl">
          <CardHeader>
            <CardTitle className="text-2xl text-white">Live responses</CardTitle>
            <CardDescription className="text-slate-400">
              Data is pulled directly from the Railway Postgres survey table.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {loading ? (
              <div className="flex items-center justify-center">
                <Loader2 className="animate-spin text-slate-500" />
              </div>
            ) : error ? (
              <p className="text-center text-sm text-amber-600">{error}</p>
            ) : records.length === 0 ? (
              <p className="text-center text-sm text-slate-400">No responses yet.</p>
            ) : (
              <div className="space-y-4">
                {records.map((record) => (
                  <Card key={record.id} className="rounded-3xl border border-slate-200 bg-white p-4 text-sm text-slate-900 shadow-md">
                    <CardHeader className="space-y-1">
                      <CardTitle className="text-lg">Response #{record.id}</CardTitle>
                      <CardDescription className="text-xs text-slate-500">
                        {new Date(record.created_at).toLocaleString()}
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="grid gap-3 md:grid-cols-2">
                        {previewFields.map((field) => (
                          <div key={`${record.id}-${field.key}`} className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
                            <p className="text-[0.65rem] uppercase tracking-[0.3em] text-slate-500">{field.label}</p>
                            <p className="mt-1 text-base text-slate-800">
                              {formatValue(record.responses[field.key])}
                            </p>
                          </div>
                        ))}
                      </div>
                      <details className="rounded-2xl bg-slate-50 p-3 text-xs text-slate-600">
                        <summary className="cursor-pointer font-semibold text-slate-700">View full payload</summary>
                        <pre className="mt-2 max-h-64 overflow-auto text-[0.6rem] text-slate-500">
{JSON.stringify(record.responses, null, 2)}
                        </pre>
                      </details>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  );
}

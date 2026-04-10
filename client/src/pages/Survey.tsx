import { useMemo, useState } from "react";
import { Controller, SubmitHandler, useForm } from "react-hook-form";
import { motion } from "framer-motion";
import { Loader2 } from "lucide-react";
import { Link } from "wouter";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Textarea } from "@/components/ui/textarea";

const surveySections = [
  {
    id: "section-business",
    title: "Section 1 · Business Basics",
    description: "Operational footprint, volume, and labor.",
    fields: [
      {
        name: "business_commodities",
        label: "1. What are the main commodities you deal in?",
        type: "textarea",
        placeholder: "e.g., tomatoes, potatoes, apples",
      },
      {
        name: "business_daily_volume",
        label: "2. On average, how many quintals/tons of produce do you handle daily?",
        type: "number",
        placeholder: "Numeric estimate in quintals or tons",
      },
      {
        name: "business_experience_years",
        label: "3. How many years have you been in this business?",
        type: "number",
        placeholder: "Years",
      },
      {
        name: "business_location",
        label: "4. Do you operate from a fixed stall, warehouse, or both?",
        type: "radio",
        options: ["Fixed stall", "Warehouse", "Both"],
      },
      {
        name: "business_staff_count",
        label: "5. How many staff or laborers do you employ?",
        type: "number",
        placeholder: "Count",
      },
    ],
  },
  {
    id: "section-sourcing",
    title: "Section 2 · Sourcing & Supply Chain",
    description: "Where produce currently comes from and how consistent the flow is.",
    fields: [
      {
        name: "sourcing_primary_origin",
        label: "6. Where do you primarily source your products from?",
        type: "text",
        placeholder: "Districts, cooperatives, or marketplaces",
      },
      {
        name: "sourcing_direct_mode",
        label: "7. Do you buy directly from farmers or through intermediaries?",
        type: "radio",
        options: ["Directly from farmers", "Through intermediaries", "Both"],
      },
      {
        name: "sourcing_intermediaries_count",
        label: "8. How many intermediaries are typically involved before goods reach you?",
        type: "number",
        placeholder: "Average count",
      },
      {
        name: "sourcing_direct_attempt",
        label: "9. Have you ever tried sourcing directly from farmers? Why or why not?",
        type: "textarea",
        placeholder: "Experience, barriers, or learnings",
      },
      {
        name: "sourcing_consistency",
        label: "10. How consistent is your supply in terms of quantity and quality?",
        type: "radio",
        options: ["Very consistent", "Moderately consistent", "Erratic / fluctuating"],
      },
    ],
  },
  {
    id: "section-pricing",
    title: "Section 3 · Pricing & Margins",
    description: "Price discovery habits and margin visibility.",
    fields: [
      {
        name: "pricing_buy_method",
        label: "11. How do you determine buying prices?",
        type: "text",
        placeholder: "Price sources or negotiation levers",
      },
      {
        name: "pricing_sell_method",
        label: "12. How do you determine selling prices?",
        type: "text",
        placeholder: "Customer mix, costs, or demand",
      },
      {
        name: "pricing_margin",
        label: "13. What is your average margin per product?",
        type: "text",
        placeholder: "Percentage or amount",
      },
      {
        name: "pricing_fluctuations",
        label: "14. What factors cause the biggest price fluctuations?",
        type: "textarea",
        placeholder: "Seasonality, fuel, supply pressure",
      },
      {
        name: "pricing_official_source",
        label: "15. Do you rely on official price sources like Kalimati?",
        type: "radio",
        options: ["Always", "Sometimes", "Rarely or never"],
      },
    ],
  },
  {
    id: "section-logistics",
    title: "Section 4 · Logistics & Wastage",
    description: "How goods move, delays, and spoilage control.",
    fields: [
      {
        name: "logistics_responsible",
        label: "16. Who is responsible for transportation of goods?",
        type: "text",
        placeholder: "Own trucks, partners, drivers",
      },
      {
        name: "logistics_delays",
        label: "17. How often do delays occur and how do they impact your pricing?",
        type: "textarea",
      },
      {
        name: "logistics_spoilage",
        label: "18. Out of 100kg, how much is typically lost due to spoilage or damage?",
        type: "number",
        placeholder: "Kgs lost",
      },
      {
        name: "logistics_challenges",
        label: "19. What are the biggest logistics challenges you face?",
        type: "textarea",
      },
      {
        name: "logistics_damaged_goods",
        label: "20. How do you handle rejected or damaged goods?",
        type: "textarea",
      },
    ],
  },
  {
    id: "section-payments",
    title: "Section 5 · Payments & Trust",
    description: "Payment habits and dispute-resolution workflows.",
    fields: [
      {
        name: "payments_methods",
        label: "21. What payment methods do you use?",
        type: "checkbox",
        options: ["Cash", "Bank transfer", "Mobile wallet", "Credit line", "Escrow / platform wallet"],
      },
      {
        name: "payments_credit_use",
        label: "22. Do you operate on credit?",
        type: "radio",
        options: ["Yes", "No"],
      },
      {
        name: "payments_credit_duration",
        label: "If yes, what is the usual duration?",
        type: "text",
        placeholder: "e.g., 15 days",
      },
      {
        name: "payments_tracking",
        label: "23. How do you track payments and dues?",
        type: "text",
        placeholder: "Registers, ledgers, digital apps",
      },
      {
        name: "payments_disputes",
        label: "24. How do you handle disputes related to quality or quantity?",
        type: "textarea",
      },
      {
        name: "payments_escrow_trust",
        label: "25. Would you trust an escrow/app-based payment system?",
        type: "radio",
        options: ["Yes", "With conditions", "Not yet"],
      },
    ],
  },
  {
    id: "section-technology",
    title: "Section 6 · Technology Usage",
    description: "Devices, connectivity, and preferred interaction modes.",
    fields: [
      {
        name: "tech_smartphone",
        label: "26. Do you use smartphones for business?",
        type: "radio",
        options: ["Yes", "No", "Sometimes"],
      },
      {
        name: "tech_apps",
        label: "27. Which apps do you currently use?",
        type: "checkbox",
        options: ["eSewa", "Khalti", "WhatsApp", "Calls/SMS", "Logistics apps", "Banking apps", "Other"],
      },
      {
        name: "tech_apps_other",
        label: "If the answer was other, list the apps.",
        type: "text",
        placeholder: "Name the platforms",
      },
      {
        name: "tech_voice_preference",
        label: "28. Would you prefer voice-based interaction over typing?",
        type: "radio",
        options: ["Yes", "No", "Occasionally"],
      },
      {
        name: "tech_connectivity",
        label: "29. How reliable is internet connectivity in your workspace?",
        type: "radio",
        options: ["Reliable", "Intermittent", "Unreliable / none"],
      },
      {
        name: "tech_language",
        label: "30. Would language (Nepali vs English) affect your usage?",
        type: "radio",
        options: ["Nepali-first", "English-first", "No preference"],
      },
    ],
  },
  {
    id: "section-platform",
    title: "Section 7 · Platform Validation",
    description: "Interactions, tracking, and trust concerns for a digital platform.",
    fields: [
      {
        name: "platform_use",
        label: "31. Would you use a platform that connects you directly with farmers?",
        type: "radio",
        options: ["Yes", "Maybe", "No"],
      },
      {
        name: "platform_features",
        label: "32. What features would be most useful for you?",
        type: "checkbox",
        options: [
          "Real-time prices",
          "Escrow payments",
          "Logistics partner matching",
          "Verified farmers",
          "Quality grading",
          "Analytics / demand trends",
        ],
      },
      {
        name: "platform_features_other",
        label: "If other features help, list them.",
        type: "text",
        placeholder: "Describe the capability",
      },
      {
        name: "platform_tracking_help",
        label: "33. Would real-time truck tracking help your operations?",
        type: "radio",
        options: ["Yes", "Maybe", "No"],
      },
      {
        name: "platform_concerns",
        label: "34. What concerns would you have about using such a platform?",
        type: "textarea",
      },
      {
        name: "platform_convince",
        label: "35. What would convince you to adopt it?",
        type: "textarea",
      },
    ],
  },
  {
    id: "section-monetization",
    title: "Section 8 · Monetization & Adoption",
    description: "Willingness to pay and pricing preferences.",
    fields: [
      {
        name: "monetization_reliability",
        label: "36. Would you pay for better supply reliability?",
        type: "radio",
        options: ["Yes", "Maybe", "No"],
      },
      {
        name: "monetization_pricing",
        label: "37. What pricing model would you prefer?",
        type: "radio",
        options: ["Flat fee", "Commission per transaction", "Subscription", "Pay-as-you-go", "Value-based / hybrid"],
      },
      {
        name: "monetization_value",
        label: "38. What value must the platform provide for you to pay?",
        type: "textarea",
      },
    ],
  },
  {
    id: "section-strategic",
    title: "Section 9 · Strategic Insights",
    description: "Open-ended suggestions to guide roadmap and partnerships.",
    fields: [
      {
        name: "strategy_problem",
        label: "39. What is the biggest problem in your current supply chain?",
        type: "textarea",
      },
      {
        name: "strategy_change",
        label: "40. If you could change one thing, what would it be?",
        type: "textarea",
      },
      {
        name: "strategy_suggestions",
        label: "41. Any suggestions for improving such a platform?",
        type: "textarea",
      },
    ],
  },
];

type SurveyField = (typeof surveySections)[number]["fields"][number];

const fieldNames = surveySections.flatMap((section) => section.fields.map((field) => field.name));

type SurveyResponse = { [key: string]: string | string[] | undefined };

export default function Survey() {
  const form = useForm<SurveyResponse>({
    defaultValues: {
      payments_methods: [],
      tech_apps: [],
      platform_features: [],
    },
  });

  const {
    control,
    handleSubmit,
    register,
    reset,
    watch,
    formState: { isSubmitting },
  } = form;

  const watchedValues = watch(fieldNames);

  const filledCount = useMemo(() => {
    return watchedValues.reduce((count, value) => {
      if (Array.isArray(value)) {
        return value.length ? count + 1 : count;
      }
      if (typeof value === "string") {
        return value.trim().length ? count + 1 : count;
      }
      return count;
    }, 0);
  }, [watchedValues]);

  const completion = Math.round((filledCount / fieldNames.length) * 100);

  const [submitState, setSubmitState] = useState<"idle" | "success" | "error">("idle");
  const [submitMessage, setSubmitMessage] = useState("");

  const onSubmit: SubmitHandler<SurveyResponse> = async (values) => {
    setSubmitState("idle");
    setSubmitMessage("");

    try {
      const response = await fetch("/api/survey", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ responses: values }),
      });

      if (!response.ok) {
        throw new Error("The server could not process the survey.");
      }

      setSubmitState("success");
      setSubmitMessage("Responses recorded in the Railway Postgres survey table.");
      reset({
        payments_methods: [],
        tech_apps: [],
        platform_features: [],
      });
    } catch (error) {
      setSubmitState("error");
      setSubmitMessage(
        error instanceof Error ? error.message : "Failed to submit. Please try again."
      );
    }
  };

  const renderField = (field: SurveyField) => {
    const baseLabel = (
      <label htmlFor={field.name} className="text-sm font-semibold text-slate-700">
        {field.label}
      </label>
    );

    if (field.type === "textarea") {
      return (
        <div key={field.name} className="space-y-2">
          {baseLabel}
          <Textarea
            id={field.name}
            {...register(field.name)}
            placeholder={field.placeholder}
            className="bg-white border border-slate-200 text-slate-900 shadow-sm"
          />
        </div>
      );
    }

    if (field.type === "text" || field.type === "number") {
      return (
        <div key={field.name} className="space-y-2">
          {baseLabel}
          <Input
            id={field.name}
            {...register(field.name)}
            type={field.type === "number" ? "number" : "text"}
            placeholder={field.placeholder}
            className="bg-white border border-slate-200 text-slate-900 shadow-sm"
          />
        </div>
      );
    }

    if (field.type === "radio") {
      return (
        <div key={field.name} className="space-y-3">
          {baseLabel}
          <Controller
            control={control}
            name={field.name}
            defaultValue=""
            render={({ field: radioField }) => {
              const radioValue =
                typeof radioField.value === "string" ? radioField.value : "";

              return (
                <RadioGroup
                  className="grid gap-3 sm:grid-cols-2"
                  value={radioValue}
                  onValueChange={radioField.onChange}
                >
                  {field.options?.map((option) => (
                <label
                  key={option}
                  className="flex cursor-pointer items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-700 transition hover:border-emerald-400 hover:bg-emerald-50"
                >
                      <RadioGroupItem value={option} />
                      <span>{option}</span>
                    </label>
                  ))}
                </RadioGroup>
              );
            }}
          />
        </div>
      );
    }

    if (field.type === "checkbox") {
      return (
        <div key={field.name} className="space-y-3">
          {baseLabel}
          <Controller
            control={control}
            name={field.name}
            defaultValue={[]}
            render={({ field: checkboxField }) => {
              const values = Array.isArray(checkboxField.value)
                ? checkboxField.value
                : [];

              const toggle = (value: string) => {
                if (values.includes(value)) {
                  checkboxField.onChange(values.filter((item) => item !== value));
                } else {
                  checkboxField.onChange([...values, value]);
                }
              };

              return (
                <div className="grid gap-3 sm:grid-cols-2">
                  {field.options?.map((option) => (
                <label
                  key={option}
                  className="flex cursor-pointer items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-700 transition hover:border-emerald-400 hover:bg-emerald-50"
                >
                      <Checkbox
                        checked={values.includes(option)}
                        onCheckedChange={() => toggle(option)}
                      />
                      <span>{option}</span>
                    </label>
                  ))}
                </div>
              );
            }}
          />
        </div>
      );
    }

    return null;
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-slate-100 py-10">
      <main className="mx-auto w-full max-w-5xl space-y-10 px-4">
        <section className="space-y-3 text-center text-slate-900">
          <p className="text-xs uppercase tracking-[0.4em] text-emerald-500">Nepal Agri-Commerce Platform</p>
          <h1 className="text-4xl font-semibold">Wholesaler Market Research Survey</h1>
          <p className="text-sm text-slate-600">
            A condensed, animated form that keeps only the essentials: project name, survey topic, and form fields with a submit action that stores responses locally.
          </p>
        </section>

        <Card className="rounded-[32px] border border-slate-200 bg-white shadow-2xl">
          <CardHeader className="space-y-1">
            <CardTitle className="text-2xl text-slate-900">Survey checkpoint</CardTitle>
            <p className="text-sm text-slate-600">
              Each section will gently animate into view, and the progress bar below tracks how many prompts you have touched.
            </p>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-4 text-xs uppercase tracking-[0.3em] text-slate-500">
                <span>Progress</span>
                <span>{completion}% fields addressed</span>
              </div>
              <div className="h-2 rounded-full bg-slate-200">
                <div
                  className="h-2 rounded-full bg-emerald-500 transition-all"
                  style={{ width: `${completion}%` }}
                />
              </div>
            </div>

            <motion.form
              layout
              className="space-y-6"
              onSubmit={handleSubmit(onSubmit)}
            >
              {surveySections.map((section, index) => (
                <motion.section
                  key={section.id}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.4, delay: index * 0.08 }}
                  className="rounded-3xl border border-slate-200 bg-slate-50 p-6 shadow-sm"
                >
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-xs uppercase tracking-[0.4em] text-emerald-500">
                      {section.title}
                    </p>
                    <span className="text-xs text-slate-500">{section.description}</span>
                  </div>
                  <div className="mt-6 grid gap-4">
                    {section.fields.map((field) => renderField(field))}
                  </div>
                </motion.section>
              ))}

              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-3">
                  <Button
                    type="submit"
                    className="rounded-2xl bg-emerald-500 px-6 py-3 text-base font-semibold text-white"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <span className="flex items-center gap-2 text-base">
                        <Loader2 className="animate-spin" size={16} />
                        Saving responses
                      </span>
                    ) : (
                      "Submit responses"
                    )}
                  </Button>
                  <Button
                    variant="outline"
                    asChild
                    className="rounded-2xl px-6 py-3 text-slate-700"
                  >
                    <Link href="/">Return to workspace</Link>
                  </Button>
                </div>
                {submitMessage ? (
                  <p
                    className={`text-sm ${
                      submitState === "success" ? "text-emerald-600" : "text-amber-600"
                    }`}
                  >
                    {submitMessage}
                  </p>
                ) : (
                  <p className="text-xs italic text-slate-500">
                    Submissions are routed to Railway Postgres via `/api/survey`.
                  </p>
                )}
              </div>
            </motion.form>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}

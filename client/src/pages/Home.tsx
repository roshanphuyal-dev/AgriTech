import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { motion } from "framer-motion";
import { Link } from "wouter";
import {
  AlertCircle,
  ArrowRight,
  Banknote,
  ClipboardCheck,
  DollarSign,
  Landmark,
  MapPinned,
  MoveRight,
  ShieldCheck,
  ShoppingBasket,
  Smartphone,
  TrendingUp,
  Truck,
  Users,
  Warehouse,
  Wifi,
  Zap,
} from "lucide-react";

const marketStats = [
  { icon: DollarSign, label: "GDP Contribution", value: "24.1%", accent: "bg-emerald-100 text-emerald-700" },
  { icon: Users, label: "Workforce Engagement", value: ">60%", accent: "bg-teal-100 text-teal-700" },
  { icon: TrendingUp, label: "Growth Rate", value: "3.35%", accent: "bg-cyan-100 text-cyan-700" },
  { icon: Zap, label: "Digital Adoption", value: "Rising", accent: "bg-blue-100 text-blue-700" },
];

const challenges = [
  {
    title: "The Middleman Problem",
    description: "Farmers receive only a fraction of the final market price due to multi-layered intermediaries.",
    impact: "20-40% price reduction",
  },
  {
    title: "Information Asymmetry",
    description: "Lack of real-time market price information leads to sub-optimal selling rates.",
    impact: "Lost revenue potential",
  },
  {
    title: "Logistics & Infrastructure",
    description: "Poor road connectivity and lack of cold storage cause significant post-harvest losses.",
    impact: "20-30% crop loss",
  },
  {
    title: "Input Scarcity",
    description: "Frequent shortages of quality fertilizers and seeds disrupt production cycles.",
    impact: "Reduced yields",
  },
];

const governmentPrograms = [
  {
    name: "Agriculture Development Strategy (ADS)",
    description: "20-year roadmap (2015-2035) for governance, productivity, and competitiveness.",
    status: "Ongoing",
  },
  {
    name: "REED Project",
    description: "World Bank-supported program providing matching grants and market linkage.",
    status: "Success: $12.5M+ mobilized, 12,000+ jobs created",
  },
  {
    name: "Prime Minister Agriculture Modernization Project (PMAMP)",
    description: "Creating specialized zones for specific high-value crops.",
    status: "Implementation",
  },
];

const privateInitiatives = [
  {
    name: "Kheti App",
    description: "End-to-end services: inputs, financing, and market linkage.",
    status: "2 Cr NPR investment secured",
  },
  {
    name: "Krishi Guru",
    description: "Information platform for weather, prices, and expert advice.",
    status: "Active deployment",
  },
  {
    name: "Cooperative Networks",
    description: "Strengthening farmer groups for collective market access.",
    status: "Expanding reach",
  },
];

const opportunities = [
  {
    problem: "Middleman Exploitation",
    solution: "Direct B2B marketplace connecting farmers/cooperatives with wholesalers.",
  },
  {
    problem: "Price Transparency",
    solution: "Real-time price tracking and historical data for better negotiation.",
  },
  {
    problem: "Logistics Challenges",
    solution: "Integrated third-party logistics or 'Uber for Trucks' model.",
  },
  {
    problem: "Quality Assurance",
    solution: "Digital grading and certification systems to build buyer trust.",
  },
  {
    problem: "Financial Inclusion",
    solution: "Digital payment records to help farmers build credit scores.",
  },
  {
    problem: "Market Information",
    solution: "Centralized platform for demand forecasting and trend analysis.",
  },
];

const feasibilityItems = [
  {
    aspect: "Technical Feasibility",
    rating: "High",
    reason: "High mobile penetration, existing payment gateways.",
  },
  {
    aspect: "Operational Feasibility",
    rating: "Moderate-High",
    reason: "Requires ground presence and cooperative partnerships.",
  },
  {
    aspect: "Market Readiness",
    rating: "High",
    reason: "Strong demand for market linkage solutions.",
  },
];

const fundingSources = [
  { source: "REED Project", amount: "Startup grants available", type: "Government" },
  { source: "USAID/Feed the Future", amount: "Market linkage funding", type: "International" },
  { source: "GAFSP", amount: "Producer-led project grants", type: "Multilateral" },
  { source: "Impact Investors", amount: "Aadhyanta, Dolma Impact Fund", type: "Private" },
];

const recommendations = [
  {
    num: "1",
    title: "Start with Cooperatives",
    description: "Target farmer cooperatives instead of individual farmers to ensure volume, quality, and trust.",
  },
  {
    num: "2",
    title: "Focus on High-Value Crops",
    description: "Begin with non-perishables or high-value perishables (large cardamom, ginger, off-season vegetables).",
  },
  {
    num: "3",
    title: "Offline-Online Hybrid Model",
    description: "Use local agents or lead farmers to facilitate digital transactions for tech-averse users.",
  },
  {
    num: "4",
    title: "Integrated Fintech",
    description: "Partner with banks to provide micro-loans based on transaction history on the platform.",
  },
];

const risks = [
  {
    risk: "Trust Deficit",
    mitigation: "Build relationships through cooperatives, start with trusted lead farmers, and provide transparent pricing.",
  },
  {
    risk: "Digital Divide",
    mitigation: "Implement human-in-the-loop approach with local agents, simple UI/UX, and offline capabilities.",
  },
  {
    risk: "Perishable Goods Risk",
    mitigation: "Invest in cold chain infrastructure, partner with logistics providers, and focus on non-perishables initially.",
  },
  {
    risk: "Policy Shifts",
    mitigation: "Engage with government early, align with national agricultural policies, and build regulatory relationships.",
  },
];

const chatgptMarketStats = [
  {
    label: "Economic weight",
    title: "Agriculture share of GDP",
    value: "25.16%",
    explanation: "Preliminary FY 2024/25 signal showing agriculture remains a major part of Nepal’s economy.",
    sourceLabel: "Source: Nepal Rastra Bank",
    sourceLink:
      "https://www.nrb.org.np/contents/uploads/2025/08/Current-Macroeconomic-and-Financial-Situation-English-Based-on-Annual-data-of-2024.25.pdf",
  },
  {
    label: "Growth signal",
    title: "Estimated real sector growth",
    value: "3.28%",
    explanation: "Indicates that efficiency gains, not hype, should drive the business case.",
    sourceLabel: "Source: Nepal Rastra Bank",
    sourceLink:
      "https://www.nrb.org.np/contents/uploads/2025/08/Current-Macroeconomic-and-Financial-Situation-English-Based-on-Annual-data-of-2024.25.pdf",
  },
  {
    label: "Fragmentation",
    title: "Holdings in 2021/22",
    value: "4.131M",
    explanation: "A very large number of holdings implies fragmented supply and aggregation problems.",
    sourceLabel: "Source: Statistical Pocket Book Nepal 2024",
    sourceLink:
      "https://giwmscdnone.gov.np/media/pdf_upload/Statistical%20Pocket%20book%20-%20Nepal%202024-compressed_cdxhdwp.pdf",
  },
  {
    label: "Land base",
    title: "Total holding area",
    value: "2.218M ha",
    explanation: "Area has declined even while the number of holdings increased, signaling smaller average farm size.",
    sourceLabel: "Source: Statistical Pocket Book Nepal 2024",
    sourceLink:
      "https://giwmscdnone.gov.np/media/pdf_upload/Statistical%20Pocket%20book%20-%20Nepal%202024-compressed_cdxhdwp.pdf",
  },
  {
    label: "Average scale",
    title: "Approximate average holding size",
    value: "0.54 ha",
    explanation: "Supports the case for co-ops, pooling, collection centers, and seller aggregation as the default platform logic.",
    sourceLabel: "Source: Derived from Statistical Pocket Book Nepal 2024",
    sourceLink:
      "https://giwmscdnone.gov.np/media/pdf_upload/Statistical%20Pocket%20book%20-%20Nepal%202024-compressed_cdxhdwp.pdf",
  },
  {
    label: "Post-harvest loss",
    title: "Fruit and vegetable loss",
    value: "20–30%",
    explanation: "Multiple studies summarized in recent analysis suggest loss can exceed 50% in adverse conditions.",
    sourceLabel: "Source: Swisscontact",
    sourceLink: "https://www.swisscontact.org/en/news/reducing-post-harvest-loss-through-logistics-services",
  },
];

const chatgptProblems = [
  {
    title: "Fragmented supply",
    description:
      "Single farmers often cannot meet the lot size, consistency, packaging, grading, and delivery reliability that wholesalers need.",
    issue: "Commercial issue: low bargaining power and frequent rejection risk",
    response: "Platform response: default seller should be a producer group, co-op, or collection center",
    need: "Execution need: pooled inventory, member contribution tracking, shared settlement logic",
  },
  {
    title: "Weak post-harvest systems",
    description:
      "Poor handling, delayed pickup, and weak storage utilization translate directly into spoilage and distress selling.",
    issue: "Commercial issue: value destruction after harvest",
    response: "Platform response: pickup coordination, storage booking, handling checkpoints, route scheduling",
    need: "Execution need: logistics partner workflows and storage utilization tracking",
  },
  {
    title: "Opaque pricing and grading",
    description:
      "Farmers and smaller aggregators often do not know how wholesale grade, deductions, or benchmark rates affect final price realization.",
    issue: "Commercial issue: middle margins stay opaque",
    response: "Platform response: benchmark price dashboards, grade-linked bid ranges, deduction transparency",
    need: "Execution need: commodity standards, grade evidence, rejection codes",
  },
  {
    title: "Asset-operation gap",
    description:
      "Infrastructure support programs exist, but utilization, governance, monitoring, and operating discipline are inconsistent.",
    issue: "Commercial issue: assets exist but results remain weak",
    response: "Platform response: become the operating layer for storage, trade, verification, and grievance tracking",
    need: "Execution need: audits, SLAs, timestamps, milestone-linked workflows",
  },
];

const chatgptEvidence = [
  {
    title: "Do not interpret “remove middlemen” literally",
    description:
      "Nepal still needs aggregation, transport, grading, storage, and dispute handling. A more realistic model is transparent service-based intermediation rather than absolute disintermediation.",
  },
  {
    title: "Managed marketplaces outperform listing-only products",
    description:
      "A listing app does not solve perishability, trust, order fulfillment, or quality disputes. The product must include operational workflows.",
  },
  {
    title: "Infrastructure alone is not enough",
    description:
      "Cold rooms and commercialization assets can remain underused unless capacity scheduling, operator accountability, and demand coordination are built around them.",
  },
  {
    title: "Compliance and grievance handling matter early",
    description:
      "Nepal’s e-commerce legal environment requires clearer disclosure, platform responsibility, and grievance handling discipline. These are not late-stage features.",
  },
];

const chatgptSolutionCards = [
  {
    title: "Seller-side structure",
    points: [
      "Producer group / co-op accounts",
      "Member lot pooling",
      "Shared inventory and packing visibility",
      "Group settlement ledger",
    ],
  },
  {
    title: "Buyer-side structure",
    points: [
      "Wholesale RFQs and standing demand",
      "Grade, volume, timing, and delivery filters",
      "Repeat order workflows",
      "Institutional buyer accounts",
    ],
  },
  {
    title: "Market intelligence",
    points: [
      "Official benchmark prices",
      "Farmgate estimate ranges",
      "Arrival and corridor intelligence",
      "Commodity and grade standardization",
    ],
  },
  {
    title: "Execution and trust",
    points: [
      "Photo and weight proof",
      "Pickup timestamps",
      "Partial acceptance and rejection workflows",
      "Dispute evidence trail",
    ],
  },
  {
    title: "Logistics and storage",
    points: [
      "Transport partner marketplace",
      "Pickup routing and load batching",
      "Cold-room slot booking",
      "Utilization and service score tracking",
    ],
  },
  {
    title: "Compliance and governance",
    points: [
      "KYC for sellers and buyers",
      "Policy disclosures",
      "Grievance ticketing and response timeline",
      "Auditable transaction history",
    ],
  },
];

const chatgptDecisionCards = [
  {
    question: "Which first corridor should anchor the pilot: Kathmandu-facing wholesale supply or a province-first route?",
    explanation:
      "Corridor choice determines logistics complexity, benchmark pricing access, buyer concentration, and early execution discipline.",
    suggestion:
      "Start with a corridor tied to an existing wholesale demand center such as Kathmandu-facing trade, because benchmark pricing, buyer density, and route economics are easier to observe and validate.",
  },
  {
    question: "Which 3–5 commodities create the fastest proof of value through loss reduction and better pricing?",
    explanation:
      "Commodity selection shapes storage needs, rejection risk, grading rules, and frequency of repeat orders.",
    suggestion:
      "Prioritize high-value perishables where spoilage and price opacity are painful enough to justify platform adoption. Avoid starting with too many commodities or with commodities lacking clear grade norms.",
  },
  {
    question: "Will the main seller identity be individual farmers, co-ops, or collection centers?",
    explanation:
      "Seller identity affects order reliability, minimum lot sizes, payments, and support burden.",
    suggestion:
      "Use co-ops, producer groups, or collection centers as the default commercial seller identity, while allowing individual farmers to participate under those structures.",
  },
  {
    question: "Who handles grading and delivery accountability when a buyer rejects part of a lot?",
    explanation:
      "Without clear accountability, disputes will destroy repeat trust and slow adoption.",
    suggestion:
      "Define accountable roles before pilot launch. A field verifier or collection-center operator should own pre-dispatch grading evidence, while the platform should own the dispute workflow and data trail.",
  },
  {
    question: "What minimum order size makes the economics work for buyers, drivers, and field operations?",
    explanation:
      "Order economics must absorb handling, support, transport coordination, and rejection risk.",
    suggestion:
      "Set corridor-specific minimums during pilot design. Build pricing around viable shipment density, not only around what individual farmers can offer on day one.",
  },
  {
    question: "Will existing middle actors be transformed into transparent service partners or treated as targets for elimination?",
    explanation:
      "Stakeholder resistance can rise sharply if the model is seen as hostile to every existing market participant.",
    suggestion:
      "Reclassify transporters, graders, storage operators, commission agents, and collection actors into visible, fee-based service roles where possible. This improves adoption and reduces friction.",
  },
];

const chatgptExecutionFlow = [
  {
    step: "01",
    title: "Problem framing and corridor selection",
    points: [
      "Define the exact trade problem: price opacity, spoilage, quality disputes, weak aggregation, or poor logistics coordination.",
      "Select one pilot corridor and a narrow commodity set.",
      "Choose one demand center and one or two supply belts.",
      "Map commodities by perishability, frequency, and grading clarity.",
      "Avoid national launch logic at this stage.",
    ],
  },
  {
    step: "02",
    title: "Stakeholder discovery and field validation",
    points: [
      "Interview farmers, co-ops, collectors, wholesalers, transporters, storage operators, and institutional buyers in the selected corridor.",
      "Document current pricing, margin spread, loss points, and rejection causes.",
      "Validate minimum order sizes and payment patterns.",
      "Identify which actors could become platform-aligned service partners.",
    ],
  },
  {
    step: "03",
    title: "Business model design",
    points: [
      "Define who pays, when revenue is recognized, and which part of the workflow the platform monetizes first.",
      "Possible early revenue: transaction fee, logistics coordination fee, storage booking fee, premium analytics.",
      "Model buyer-side and seller-side fee sensitivity separately.",
      "Do not add financing products before proving operational truth.",
    ],
  },
  {
    step: "04",
    title: "Capital pooling and funding preparation",
    points: [
      "Separate product build capital, pilot operations capital, and any working-capital exposure.",
      "Build a clear ask for grants, co-financing, or partner-backed pilots.",
      "Use a staged funding memo tied to milestones.",
      "Prepare documentation for challenge funds, donor-aligned programs, and cost-sharing opportunities.",
      "Require matched contribution where it improves stakeholder commitment.",
    ],
  },
  {
    step: "05",
    title: "Operational model and SOP design",
    points: [
      "Before software build accelerates, define how pickup, grading, proof capture, storage booking, acceptance, rejection, and grievance handling work in the real world.",
      "Create commodity-specific grade templates.",
      "Define role ownership for field verification and dispute escalation.",
      "Design standard operating procedures for every handoff.",
    ],
  },
  {
    step: "06",
    title: "Product planning and system architecture",
    points: [
      "Design web and mobile experiences around the real operational workflow, not abstract marketplace screens.",
      "Modules: onboarding, seller pooling, RFQ, trade workflow, logistics, storage, compliance, analytics.",
      "Build for multilingual clarity and low-friction mobile use in field conditions.",
      "Plan role-based permissions for field agents, co-ops, buyers, and admins.",
    ],
  },
  {
    step: "07",
    title: "MVP development",
    points: [
      "Build the narrowest version that can complete one verified B2B transaction loop in the pilot corridor.",
      "Essential MVP: KYC, pooled inventory, RFQ/order, proof capture, pickup status, acceptance/rejection, ledger, support workflow.",
      "Use daily benchmark prices from existing official market sources where relevant.",
      "Keep customization low until field evidence accumulates.",
    ],
  },
  {
    step: "08",
    title: "Pilot testing and shadow operations",
    points: [
      "Run live pilot transactions with manual support behind the scenes.",
      "Track fill rate, spoilage reduction, delivery time, rejection rate, support load, and repeat order behavior.",
      "Capture reasons for dispute and data gaps.",
      "Stress-test logistics and storage coordination under real conditions.",
    ],
  },
  {
    step: "09",
    title: "Commercial refinement and monetization tuning",
    points: [
      "Adjust pricing, service-level commitments, and partner roles based on actual unit economics and behavioral data.",
      "Decide which fees are direct, which are bundled, and which are premium.",
      "Use pilot evidence to improve capital pitches and partner negotiations.",
      "Avoid subsidy-dependent pricing unless intentionally grant-backed for a defined period.",
    ],
  },
  {
    step: "10",
    title: "Scale-up and controlled expansion",
    points: [
      "Expand to adjacent corridors or commodities only after repeat transaction reliability and operating margins are visible.",
      "Scale by playbook, not by ambition alone.",
      "Add finance partnerships only after clean trade records exist.",
      "Use corridor-level dashboards to govern expansion discipline.",
    ],
  },
];

const chatgptFundingCards = [
  {
    title: "Potential capital sources",
    points: [
      "Government-linked cost-sharing and commercialization support channels",
      "World Bank or donor-aligned productive partnership mechanisms",
      "Challenge funds and innovation grants",
      "Co-op pooling and partner-financed pilots",
      "Bank partnerships later, after the platform can produce credible transaction history",
    ],
  },
  {
    title: "Suggested early monetization",
    points: [
      "Transaction facilitation fee for verified trade",
      "Logistics coordination fee",
      "Storage booking fee or utilization fee",
      "Premium buyer analytics and sourcing tools",
      "Later-stage settlement or finance-enablement services",
    ],
  },
  {
    title: "Capital discipline recommendations",
    points: [
      "Raise product capital separately from working capital",
      "Use milestone-based disbursement internally as well as externally",
      "Do not absorb too much inventory risk in the first phase",
      "Prefer partner-led logistics to owned asset expansion",
    ],
  },
  {
    title: "Major caution",
    points: [
      "Grant availability should be treated as acceleration capital, not the entire business model.",
      "The platform should be able to show value even before large external funding arrives.",
    ],
  },
];

const chatgptRiskCards = [
  {
    title: "Scaling too early",
    description:
      "Expanding geography before trade reliability is proven can overwhelm support, logistics, and trust.",
  },
  {
    title: "Too many commodities",
    description:
      "Without grade and rejection discipline, commodity sprawl creates confusion and operational breakdown.",
  },
  {
    title: "Guaranteeing price too soon",
    description:
      "Price guarantees without strong offtake contracts and working capital can create severe financial exposure.",
  },
  {
    title: "Owning assets too early",
    description:
      "Owning trucks or cold-chain infrastructure too soon can turn a coordination business into a capex burden.",
  },
  {
    title: "Weak compliance design",
    description:
      "Missing KYC, disclosure, grievance handling, and audit trails can create legal and reputational risk.",
  },
  {
    title: "Treating it like generic e-commerce",
    description:
      "The real business is supply-chain coordination, not only product listing and order checkout.",
  },
];

const chatgptSources = [
  {
    label: "Nepal Rastra Bank – Current Macroeconomic and Financial Situation (annual data of 2024/25)",
    link: "https://www.nrb.org.np/contents/uploads/2025/08/Current-Macroeconomic-and-Financial-Situation-English-Based-on-Annual-data-of-2024.25.pdf",
  },
  {
    label: "Statistical Pocket Book Nepal 2024",
    link: "https://giwmscdnone.gov.np/media/pdf_upload/Statistical%20Pocket%20book%20-%20Nepal%202024-compressed_cdxhdwp.pdf",
  },
  {
    label: "Kalimati Fruit and Vegetable Market Development Board",
    link: "https://kalimatimarket.gov.np/price",
  },
  {
    label: "Swisscontact – Reducing post-harvest loss through logistics services",
    link: "https://www.swisscontact.org/en/news/reducing-post-harvest-loss-through-logistics-services",
  },
  {
    label: "PMAMP – Study report on status and effectiveness of cold rooms / cold chambers",
    link: "https://www.pmamp.gov.np/sites/default/files/2025-07/Study%20Report%20on%20Status%20%26%20Effectiveness%20of%20Cold%20Rooms-Cold%20Chambers%20Established%20Under%20PMAMP.pdf",
  },
  {
    label: "Agriculture Development Strategy 2015–2035",
    link: "https://doad.lumbini.gov.np/media/publications/Agriculture_Development_Strategy_ADS_2015-2035_Part_1.pdf",
  },
  {
    label: "World Bank – Rural Enterprise and Economic Development Project launch",
    link: "https://www.worldbank.org/en/news/press-release/2021/11/18/government-of-nepal-and-the-world-bank-launch-80-million-rural-enterprise-and-economic-development-project",
  },
  {
    label: "World Bank – Nepal Rural Enterprise and Economic Development Project document",
    link: "https://documents1.worldbank.org/curated/en/784741604196025838/pdf/Nepal-Rural-Enterprise-and-Economic-Development-Project.pdf",
  },
  {
    label: "GAFSP / FANSEP implementation completion report",
    link: "https://www.gafspfund.org/sites/default/files/inline-files/ICR_P164319_FANSEP.pdf",
  },
  {
    label: "GGGI – Terai Agribusiness and Enterprise Challenge Fund brochure",
    link: "https://gggi.org/wp-content/uploads/2023/03/E.-CF-Brochure-Final-.pdf",
  },
  {
    label: "UNDP Nepal – National Youth Agri Innovation Challenge startup profiles",
    link: "https://www.undp.org/nepal/publications/national-youth-agri-innovation-challenge-startup-profiles",
  },
  {
    label: "ASDP – Agriculture Sector Development Programme",
    link: "https://www.asdp.gov.np/",
  },
  {
    label: "Nepal E-Commerce Act, 2081",
    link: "https://giwmscdnone.gov.np/media/files/E-Commerce%20Act%2C%202081_yr7k9o5.pdf",
  },
];

const geminiStats = [
  {
    title: "Population employed in agriculture",
    value: "60%",
    description:
      "Agriculture remains a dominant livelihood base in Nepal, which makes sector efficiency a national economic issue rather than a niche market concern.",
    accent: "border-l-emerald-500",
  },
  {
    title: "Contribution to national GDP",
    value: "24%",
    description:
      "The gap between employment share and output contribution signals the need for modernization, coordination, and market-facing productivity gains.",
    accent: "border-l-sky-500",
  },
];

const geminiProblemFlow = [
  { actor: "Farmer", note: "Base price", accent: "bg-red-100 text-red-700" },
  { actor: "Local Collector", note: "+ Margin", accent: "bg-amber-100 text-amber-700" },
  { actor: "Kalimati Wholesaler", note: "+ Syndicate Margin", accent: "bg-rose-100 text-rose-700" },
  { actor: "Retailer / Consumer", note: "Max price", accent: "bg-slate-200 text-slate-700" },
];

const geminiMarkup = [
  { label: "Farmer Revenue", value: "NPR 30/kg" },
  { label: "Local Collector Markup", value: "NPR 15/kg" },
  { label: "Kalimati Syndicate Markup", value: "NPR 35/kg" },
  { label: "Retailer Markup", value: "NPR 20/kg" },
];

const geminiSolutionPoints = [
  "Transparent Pricing: Algorithm-driven fair market values.",
  "Reduced Post-Harvest Loss: Direct routing cuts transit time.",
  "Guaranteed Payments: Digital escrow prevents fraud.",
];

const geminiFundingScores = [
  { label: "International Grants (USAID)", score: "9.0 / 10" },
  { label: "Impact Venture Capital", score: "8.5 / 10" },
  { label: "Local Angel Investors", score: "7.0 / 10" },
  { label: "Gov. Innovation Grants", score: "5.5 / 10" },
];

const geminiFundingNotes = [
  {
    title: "USAID and international development funding",
    description:
      "High volume grants for systemic agricultural modernization. High compliance requirements.",
  },
  {
    title: "Impact VC",
    description:
      "Funds such as Dolma or Team Ventures look for scalable technology with ESG alignment, but require a strong MVP and early traction.",
  },
  {
    title: "Government innovation grants",
    description:
      "Strong fit for seed-stage support, though timelines can be slower because of bureaucratic processes.",
  },
];

const claudeSummaryStats = [
  {
    icon: DollarSign,
    title: "Agriculture share of GDP",
    value: "~25%",
    description: "Agriculture remains a backbone sector even as its relative contribution has declined over time.",
  },
  {
    icon: Users,
    title: "Households reliant on agriculture",
    value: "62%",
    description: "A majority of households still depend on agriculture as a primary livelihood base.",
  },
  {
    icon: TrendingUp,
    title: "Commercialization rate",
    value: "44.7%",
    description: "More than half of agricultural entities remain subsistence-oriented, limiting market efficiency.",
  },
  {
    icon: Banknote,
    title: "Agriculture budget share",
    value: "3.36%",
    description: "Public budget allocation remains materially below what the sector needs for transformation.",
  },
];

const claudeProduceZones = [
  { region: "Terai (grain basket)", produce: "Rice, wheat, maize, oilseeds, sugarcane, vegetables" },
  { region: "Mid-Hills", produce: "Maize, millet, pulses, fruits, vegetables, cardamom" },
  { region: "High Hills / Mountains", produce: "Potatoes, apples, barley, medicinal herbs, cardamom" },
  { region: "Kathmandu Valley", produce: "High-value vegetables, dairy, poultry" },
];

const claudeMiddlemenCases = [
  "Kapilvastu District: tomatoes and cabbages left to rot despite demand.",
  "Nawalpur: paddy farmers not receiving government floor prices.",
  "Dhading / Dhunibesi: farmers disconnected from Kalimati markets where their produce is sold.",
  "Chitwan: dairy farmers unable to secure fair prices despite policy support.",
  "Dharan-Dhankuta: oranges worth Rs 600 million mostly wasted or sold cheaply due to weak storage and market access.",
];

const claudeInfrastructureCards = [
  {
    icon: Truck,
    title: "Road and physical infrastructure",
    description:
      "Rugged terrain, damaged perishables during transit, scattered farms, and weak rural connectivity make aggregation expensive and time-sensitive.",
  },
  {
    icon: Warehouse,
    title: "Cold chain",
    description:
      "Cold storage units, refrigerated trucks, pack houses, and ripening chambers remain extremely limited. The platform should prioritize speed of matching over assuming storage exists.",
  },
  {
    icon: Zap,
    title: "Electricity",
    description:
      "Nepal became a net electricity exporter in 2024, which improves the long-term outlook for rural connectivity and cold-chain development.",
  },
];

const claudeDigitalCards = [
  {
    icon: Smartphone,
    title: "Internet and mobile penetration",
    points: [
      "16.5 million internet users as of January 2025",
      "55.8% internet penetration",
      "96% access the internet via mobile",
      "80.5% of mobile connections are broadband",
    ],
  },
  {
    icon: Wifi,
    title: "Rural digital divide",
    points: [
      "Kathmandu Valley household internet access: 79.3%",
      "Rural municipalities: 17.4%",
      "Karnali Province: 14%",
      "Implication: offline sync, Nepali UI, low-bandwidth design, and SMS fallback are necessary",
    ],
  },
  {
    icon: Landmark,
    title: "Digital payments",
    points: [
      "eSewa, Khalti, FonePay, IME Pay, ConnectIPS, and mobile banking are all active",
      "Post-COVID payment adoption accelerated sharply",
      "Digital literacy and trust remain barriers for rural users",
      "Escrow and hybrid cash fallback are pragmatic design choices",
    ],
  },
];

const claudePolicyCards = [
  {
    title: "Agriculture Development Strategy (ADS) 2015–2035",
    description:
      "ADS explicitly supports digital market platforms, cooperative-based market organization, commodity pricing transparency, and market linkages.",
  },
  {
    title: "Minimum Support Price policy",
    description:
      "MSP remains weak in practice because middlemen dominate price setting; a transparent direct marketplace can improve enforcement through competition.",
  },
  {
    title: "Digital Nepal Framework",
    description:
      "The framework supports commodity markets going online, community digital centers, and common platforms that reduce distribution cost.",
  },
  {
    title: "Nepal Startup Policy (2080/2023)",
    description:
      "The startup policy, IT startup loan program, and local incentives create an aligned policy context for agritech launch and grant positioning.",
  },
];

const claudeInitiativeCards = [
  {
    title: "Freshktm",
    result: "Worked",
    description:
      "Freshktm built an end-to-end fresh supply chain, worked with ~10,000 farmers, and reduced loss from 35% to under 5%, but its owned-operations model is capital intensive and B2C-oriented.",
  },
  {
    title: "CASA Nepal",
    result: "Mixed",
    description:
      "E-commerce was viable, but only with heavy digital literacy support and direct technical assistance. WhatsApp and SMS proved more effective than pure app-first workflows.",
  },
  {
    title: "DESIS",
    result: "Worked",
    description:
      "A seed digital platform that achieved government integration and cybersecurity clearance, showing that officially recognized agri-digital systems are possible in Nepal.",
  },
  {
    title: "Metrotarkari and stalled government portals",
    result: "Did not scale",
    description:
      "Poor UX, English-first design, weak trust systems, and lack of logistics or transaction backbone limited adoption and sustainability.",
  },
];

const claudeCompetitiveRows = [
  { platform: "Freshktm", model: "B2C, own supply chain", status: "Active", gap: "B2B gap; capital-intensive model" },
  { platform: "Smart Krishi", model: "Info platform, market data", status: "Active", gap: "No actual transactions" },
  { platform: "IFA Krishi", model: "Input supply", status: "Active", gap: "Does not connect to wholesalers" },
  { platform: "Krishakraprabidhi", model: "Content platform", status: "Active", gap: "Ad-driven; no marketplace" },
  { platform: "Metrotarkari.com", model: "Agro e-commerce", status: "Largely failed", gap: "Poor UX, no trust layer" },
  { platform: "Daraz", model: "General e-commerce", status: "Active", gap: "Not agriculture-specific; no farmer tools" },
];

const claudeGapMapping = [
  { problem: "Farmers don't know market prices", feature: "Real-time Kalimati wholesale price feed" },
  { problem: "Farmers can't find wholesalers", feature: "Discovery marketplace with seasonal availability" },
  { problem: "Wholesalers can't find reliable farmers", feature: "Verified farmer profiles with crop calendar and reviews" },
  { problem: "7-layer middlemen markup", feature: "Direct B2B negotiation without intermediary commission layers" },
  { problem: "No trust between strangers", feature: "Escrow payment, ratings, reviews, and identity verification" },
  { problem: "Produce rots before sale", feature: "Fast matching plus logistics partner integration" },
  { problem: "Language and literacy barrier", feature: "Nepali-first UI, voice-based listings, image-based produce posting" },
  { problem: "Payment risk", feature: "Digital wallet integration plus optional COD with escrow" },
];

const claudeFeasibility = [
  {
    title: "Technical feasibility",
    rating: "High",
    description:
      "A standard web/mobile stack, open market-data feeds, and payment APIs make the technical path straightforward.",
  },
  {
    title: "Market feasibility",
    rating: "High",
    description:
      "Demand is large, the pain point is severe, direct B2B competition is limited, and government policy is aligned.",
  },
  {
    title: "Operational feasibility",
    rating: "Medium",
    description:
      "Wholesaler onboarding is easier than farmer onboarding. Peri-urban starting zones and partner-led logistics reduce complexity.",
  },
  {
    title: "Financial feasibility",
    rating: "Medium",
    description:
      "Infrastructure cost is manageable, but field operations and onboarding create real burn before transaction revenue compounds.",
  },
];

const claudeRevenueStreams = [
  "Transaction commission at 2–4% of GMV",
  "Premium listings for verified or featured sellers",
  "Logistics partner revenue share",
  "Seasonal data analytics for buyers",
  "Input procurement referrals",
  "Insurance referrals",
  "Cold storage booking once partners exist",
  "Advance order premiums for booking certainty",
];

const claudeFinancialModel = [
  { year: "Y1", tx: "1,000 / month", gmv: "Rs 50,000,000 / month", revenue: "Rs 1,500,000 / month", annual: "Rs 18,000,000" },
  { year: "Y2", tx: "7,500 / month", gmv: "Rs 450,000,000 / month", revenue: "Rs 13,500,000 / month", annual: "Rs 162,000,000" },
  { year: "Y3", tx: "30,000 / month", gmv: "Rs 2,100,000,000 / month", revenue: "Rs 63,000,000 / month", annual: "Rs 756,000,000" },
];

const claudeFundingSources = [
  "Nepal IT Startup Loan Program",
  "PMAMP pilot or co-branding partnerships",
  "UNCDF Nepal AgriTECH Innovation Challenge",
  "SDC / Swisscontact / Aadhyanta DIAL Accelerator",
  "USAID Feed the Future Nepal and Development Innovation Ventures",
  "World Bank / GAFSP-aligned implementation opportunities",
  "FAO Nepal partnerships",
  "ADB commercialization and digital platform windows",
  "NEXT Venture Corp, TSN, FasterCapital, and local VC networks",
];

const claudeFundingSequence = [
  { phase: "Phase 0", timing: "Now", plan: "Bootstrapping plus Government IT Startup Loan" },
  { phase: "Phase 1", timing: "0–6 months", plan: "UNCDF AgriTECH Grant plus SDC/Aadhyanta Accelerator" },
  { phase: "Phase 2", timing: "6–18 months", plan: "USAID DIV seed grant plus TSN pitch competition" },
  { phase: "Phase 3", timing: "18–36 months", plan: "Regional VC or USAID scale grant" },
];

const claudeRisks = [
  {
    title: "Farmer adoption failure",
    likelihood: "High",
    impact: "Critical",
    mitigation:
      "Build Nepali-first, low-literacy, offline-capable experiences and use field agents or extension networks for onboarding.",
  },
  {
    title: "Middlemen retaliation",
    likelihood: "High",
    impact: "High",
    mitigation:
      "Frame the platform as enabling access to more buyers, build legitimacy through partners, and avoid explicitly hostile positioning.",
  },
  {
    title: "Trust and payment fraud",
    likelihood: "Medium",
    impact: "High",
    mitigation:
      "Use escrow, produce verification, ratings, graduated trust limits, and fast dispute resolution workflows.",
  },
  {
    title: "Logistics failure",
    likelihood: "Medium",
    impact: "High",
    mitigation:
      "Start with short-haul routes, use existing transporters, and avoid owning logistics in the first phase.",
  },
  {
    title: "Regulatory and policy risk",
    likelihood: "Low-Medium",
    impact: "Medium",
    mitigation:
      "Register early, validate payment compliance, and keep the positioning closer to market facilitation than financial services.",
  },
  {
    title: "Technology execution risk",
    likelihood: "Medium",
    impact: "Medium",
    mitigation:
      "Start with a narrow MVP, use existing APIs, and validate with a constrained farmer-wholesaler pilot before scaling.",
  },
  {
    title: "Seasonal and weather dependency",
    likelihood: "High",
    impact: "Medium",
    mitigation:
      "Cover multiple crop categories, add off-season utility, and expand into cash crops with better year-round economics.",
  },
];

const claudeRecommendations = [
  "Register the company and apply for the IT Startup Loan.",
  "Apply to the Aadhyanta DIAL Accelerator.",
  "Launch a bilingual landing page for farmer and wholesaler waitlists.",
  "Prototype the price transparency tool using the Kalimati API.",
  "Conduct 30 field interviews across peri-Kathmandu supply and demand nodes.",
];

const claudeMvpPhases = [
  {
    title: "Version 1",
    points: [
      "Farmer profile creation",
      "Produce listing with photo, weight, price, and availability date",
      "Wholesaler browse and filter",
      "Live Kalimati price board",
      "Direct contact and Nepali + English UI",
      "Android-first mobile app plus web app",
    ],
  },
  {
    title: "Version 2",
    points: [
      "User verification",
      "eSewa and Khalti integration",
      "Escrow for higher-value orders",
      "Order confirmation and delivery tracking",
      "Ratings and reviews",
      "SMS notifications",
    ],
  },
];

const claudeRollout = [
  { phase: "Phase 1", geography: "Kathmandu + peri-Kathmandu ring", note: "Best connectivity and highest market concentration" },
  { phase: "Phase 2", geography: "Terai corridor", note: "High-volume trade and stronger roads" },
  { phase: "Phase 3", geography: "Eastern Hills", note: "High-value crops such as cardamom, tea, and oranges" },
  { phase: "Phase 4", geography: "Full Nepal", note: "Mountains last, after offline-first maturity" },
];

function ResearchPlaceholder({ model }: { model: string }) {
  return (
    <Card className="border border-dashed border-slate-300 bg-white/80 shadow-sm">
      <CardHeader>
        <CardTitle className="text-2xl text-slate-900">{model} Research</CardTitle>
        <CardDescription className="text-base text-slate-600">
          This page is ready. Share the content you want included and I’ll structure it here.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 text-slate-600">
          Waiting for your research notes, summaries, links, or structured data for {model}.
        </div>
      </CardContent>
    </Card>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(16,185,129,0.16),_transparent_28%),linear-gradient(180deg,_#f8fffc_0%,_#edf7f3_48%,_#ffffff_100%)]">
      <main className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-4 py-8 md:px-8 md:py-12">
        <div className="space-y-4">
          <Badge className="rounded-full bg-emerald-600 px-4 py-1 text-white hover:bg-emerald-600">
            Agri-Market Research Workspace
          </Badge>
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-3xl space-y-3">
              <h1 className="text-4xl font-semibold tracking-tight text-slate-950 md:text-5xl">
                Research pages for Manus, Gemini, ChatGPT, and Claude
              </h1>
              <p className="text-lg leading-8 text-slate-600">
                All of the current project information is grouped under Manus Research. The other pages are ready for the material you plan to add next.
              </p>
              <div className="flex flex-wrap gap-3">
                <Button
                  asChild
                  className="h-10 rounded-full bg-emerald-500 px-4 py-1 text-sm font-semibold text-white shadow-lg shadow-emerald-200/60 hover:bg-emerald-400"
                >
                  <Link href="/survey">Launch survey</Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="h-10 rounded-full border-slate-300 bg-white/80 px-4 py-1 text-sm font-semibold text-slate-700 hover:border-emerald-300"
                >
                  <Link href="/responses">View responses</Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="h-10 rounded-full border-slate-300 bg-white/80 px-4 py-1 text-sm font-semibold text-slate-700 hover:border-slate-800"
                >
                  <Link href="/analytics">View analytics</Link>
                </Button>
              </div>
            </div>

          </div>
        </div>

        <Tabs defaultValue="manus" className="gap-6">
          <TabsList className="h-auto w-full flex-wrap justify-start gap-2 rounded-2xl bg-white/80 p-2 shadow-sm">
            <TabsTrigger value="manus" className="min-w-[150px] rounded-xl px-4 py-2">
              Manus Research

            </TabsTrigger>
            <TabsTrigger value="gemini" className="min-w-[150px] rounded-xl px-4 py-2">
              Gemini Research
            </TabsTrigger>
            <TabsTrigger value="chatgpt" className="min-w-[150px] rounded-xl px-4 py-2">
              ChatGPT Research
            </TabsTrigger>
            <TabsTrigger value="claude" className="min-w-[150px] rounded-xl px-4 py-2">
              Claude Research
            </TabsTrigger>
          </TabsList>

          <TabsContent value="manus" className="space-y-6">
            <Card className="overflow-hidden border-0 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white shadow-2xl">
              <CardContent className="grid gap-8 p-8 md:grid-cols-[1.2fr_0.8fr] md:p-10">
                <div className="space-y-6">
                  <Badge variant="outline" className="border-emerald-400/40 bg-emerald-400/10 text-emerald-100">
                    Manus Research
                  </Badge>
                  <div className="space-y-4">
                    <h2 className="text-3xl font-semibold leading-tight md:text-4xl">
                      Nepal&apos;s agriculture market transformation
                    </h2>
                    <p className="max-w-2xl text-base leading-7 text-slate-300 md:text-lg">
                      A comprehensive resource for farmers, wholesalers, and investors exploring the opportunities and challenges in Nepal&apos;s agri-ecommerce ecosystem.
                    </p>
                  </div>
                </div>
                <img
                  src="https://d2xsxph8kpxj0f.cloudfront.net/310519663534624556/Kmz4RdYd5nCAZWATjGDbrC/hero-nepal-agriculture-PPc7bG4w3ghiPi8Dj5zWnR.webp"
                  alt="Nepal Agriculture"
                  className="h-full min-h-72 w-full rounded-3xl object-cover"
                />
              </CardContent>
            </Card>

            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
              {marketStats.map((stat) => (
                <Card key={stat.label} className="border-0 bg-white/90 shadow-md">
                  <CardContent className="p-6">
                    <div className={`mb-4 flex size-14 items-center justify-center rounded-2xl ${stat.accent}`}>
                      <stat.icon className="size-7" />
                    </div>
                    <p className="mb-1 text-sm text-slate-500">{stat.label}</p>
                    <p className="text-3xl font-semibold text-slate-950">{stat.value}</p>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
              <Card className="border-0 bg-white/90 shadow-md">
                <CardHeader>
                  <CardTitle className="text-2xl text-slate-950">Current challenges</CardTitle>
                  <CardDescription>Systemic issues hindering agricultural growth in Nepal.</CardDescription>
                </CardHeader>
                <CardContent className="grid gap-4 md:grid-cols-2">
                  {challenges.map((issue) => (
                    <Card key={issue.title} className="border-l-4 border-l-red-500 shadow-none">
                      <CardHeader>
                        <div className="flex items-start gap-3">
                          <AlertCircle className="mt-0.5 size-5 shrink-0 text-red-500" />
                          <CardTitle className="text-lg text-slate-900">{issue.title}</CardTitle>
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <p className="text-sm leading-6 text-slate-600">{issue.description}</p>
                        <div className="rounded-lg bg-red-50 px-3 py-2 text-sm font-medium text-red-700">
                          Impact: {issue.impact}
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </CardContent>
              </Card>

              <Card className="border-0 bg-white/90 shadow-md">
                <CardHeader>
                  <CardTitle className="text-2xl text-slate-950">Platform opportunities</CardTitle>
                  <CardDescription>Technology-enabled interventions for the market.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {opportunities.map((opp) => (
                    <div key={opp.problem} className="rounded-2xl border border-emerald-100 bg-emerald-50/60 p-4">
                      <p className="font-semibold text-slate-900">{opp.problem}</p>
                      <p className="mt-1 text-sm leading-6 text-slate-600">{opp.solution}</p>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>

            <div className="grid gap-6 xl:grid-cols-2">
              <Card className="border-0 bg-white/90 shadow-md">
                <CardHeader>
                  <CardTitle className="text-2xl text-slate-950">Government programs</CardTitle>
                  <CardDescription>Public initiatives supporting agricultural modernization.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {governmentPrograms.map((program) => (
                    <Card key={program.name} className="border-l-4 border-l-emerald-500 shadow-none">
                      <CardHeader>
                        <CardTitle className="text-lg text-slate-900">{program.name}</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-2">
                        <p className="text-sm leading-6 text-slate-600">{program.description}</p>
                        <div className="rounded-lg bg-emerald-50 px-3 py-2 text-sm font-medium text-emerald-700">
                          {program.status}
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </CardContent>
              </Card>

              <Card className="border-0 bg-white/90 shadow-md">
                <CardHeader>
                  <CardTitle className="text-2xl text-slate-950">Private sector and AgriTech</CardTitle>
                  <CardDescription>Commercial and startup efforts expanding market access.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {privateInitiatives.map((initiative) => (
                    <Card key={initiative.name} className="border-l-4 border-l-teal-500 shadow-none">
                      <CardHeader>
                        <CardTitle className="text-lg text-slate-900">{initiative.name}</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-2">
                        <p className="text-sm leading-6 text-slate-600">{initiative.description}</p>
                        <div className="rounded-lg bg-teal-50 px-3 py-2 text-sm font-medium text-teal-700">
                          {initiative.status}
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </CardContent>
              </Card>
            </div>

            <div className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
              <Card className="border-0 bg-white/90 shadow-md">
                <CardHeader>
                  <CardTitle className="text-2xl text-slate-950">Feasibility assessment</CardTitle>
                  <CardDescription>Execution viability across technical, operational, and market dimensions.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {feasibilityItems.map((item) => (
                    <div key={item.aspect} className="rounded-2xl border border-blue-100 bg-blue-50/50 p-4">
                      <div className="mb-2 flex items-start justify-between gap-3">
                        <p className="font-semibold text-slate-900">{item.aspect}</p>
                        <Badge className="bg-green-600 text-white hover:bg-green-600">{item.rating}</Badge>
                      </div>
                      <p className="text-sm leading-6 text-slate-600">{item.reason}</p>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card className="border-0 bg-white/90 shadow-md">
                <CardHeader>
                  <CardTitle className="text-2xl text-slate-950">Funding sources</CardTitle>
                  <CardDescription>Potential grant, investor, and development capital channels.</CardDescription>
                </CardHeader>
                <CardContent className="grid gap-4 md:grid-cols-2">
                  {fundingSources.map((fund) => (
                    <div key={fund.source} className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                      <div className="mb-2 flex items-start justify-between gap-3">
                        <p className="font-semibold text-slate-900">{fund.source}</p>
                        <Badge variant="outline">{fund.type}</Badge>
                      </div>
                      <p className="text-sm leading-6 text-slate-600">{fund.amount}</p>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>

            <div className="grid gap-6 xl:grid-cols-2">
              <Card className="border-0 bg-white/90 shadow-md">
                <CardHeader>
                  <CardTitle className="text-2xl text-slate-950">Strategic recommendations</CardTitle>
                  <CardDescription>Suggested sequencing for a pragmatic market entry.</CardDescription>
                </CardHeader>
                <CardContent className="grid gap-4">
                  {recommendations.map((rec) => (
                    <Card key={rec.num} className="overflow-hidden border-0 bg-slate-50 shadow-none">
                      <div className="h-1.5 bg-gradient-to-r from-emerald-600 to-teal-600" />
                      <CardContent className="flex gap-4 p-5">
                        <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-emerald-100 font-semibold text-emerald-700">
                          {rec.num}
                        </div>
                        <div>
                          <p className="font-semibold text-slate-900">{rec.title}</p>
                          <p className="mt-1 text-sm leading-6 text-slate-600">{rec.description}</p>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </CardContent>
              </Card>

              <Card className="border-0 bg-white/90 shadow-md">
                <CardHeader>
                  <CardTitle className="text-2xl text-slate-950">Potential risks and mitigation</CardTitle>
                  <CardDescription>Constraints to address before scaling the platform.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {risks.map((item) => (
                    <Card key={item.risk} className="border-l-4 border-l-red-500 shadow-none">
                      <CardHeader>
                        <CardTitle className="text-lg text-slate-900">{item.risk}</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm leading-6 text-slate-600">{item.mitigation}</p>
                      </CardContent>
                    </Card>
                  ))}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="gemini">
            <div className="space-y-6">
              <Card className="overflow-hidden border-0 bg-gradient-to-br from-slate-950 via-slate-900 to-black text-white shadow-2xl">
                <CardContent className="grid gap-8 p-8 md:grid-cols-[1.15fr_0.85fr] md:p-10">
                  <div className="space-y-5">
                    <Badge variant="outline" className="border-white/30 bg-white/10 text-white">
                      Gemini Research
                    </Badge>
                    <div className="space-y-4">
                      <h2 className="text-3xl font-semibold leading-tight md:text-4xl">
                        Revolutionizing Nepal&apos;s agricultural supply chain
                      </h2>
                      <p className="inline-block rounded-full bg-emerald-200 px-4 py-2 text-sm font-semibold text-slate-950">
                        Bypassing Middlemen to Empower Farmers
                      </p>
                      <p className="max-w-3xl text-base leading-7 text-sky-50 md:text-lg">
                        A deep-dive analysis into the feasibility, market conditions, and impact of a direct Farmer-to-Wholesaler B2B application in the Nepali ecosystem.
                      </p>
                    </div>
                  </div>

                  <Card className="border border-white/20 bg-slate-950/20 text-white shadow-none">
                    <CardHeader>
                      <CardTitle className="text-2xl">Research framing</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4 text-sm leading-6 text-sky-50">
                      <p>
                        Agriculture is more than an industry in Nepal; it is a way of life. Yet the sector still operates with major efficiency gaps and weak commercial routing.
                      </p>
                      <p>
                        The central thesis is that a direct B2B application can improve price realization for farmers and procurement efficiency for wholesalers by reducing avoidable intermediation.
                      </p>
                      <p>
                        In this framing, the platform acts as a matching engine, logistics coordinator, and payment escrow layer.
                      </p>
                    </CardContent>
                  </Card>
                </CardContent>
              </Card>

              <div className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
                <Card className="border-0 bg-white/90 shadow-md">
                  <CardHeader>
                    <CardTitle className="text-2xl text-slate-950">The backbone of Nepal</CardTitle>
                    <CardDescription>Why agriculture matters and why modernization remains urgent.</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {geminiStats.map((item) => (
                      <Card key={item.title} className={`border-l-4 ${item.accent} shadow-none`}>
                        <CardContent className="space-y-3 p-5">
                          <p className="text-sm text-slate-500">{item.title}</p>
                          <p className="text-4xl font-semibold text-slate-950">{item.value}</p>
                          <p className="text-sm leading-6 text-slate-600">{item.description}</p>
                        </CardContent>
                      </Card>
                    ))}
                  </CardContent>
                </Card>

                <Card className="border-0 bg-white/90 shadow-md">
                  <CardHeader>
                    <CardTitle className="text-2xl text-slate-950">Economic interpretation</CardTitle>
                    <CardDescription>Employment weight versus output efficiency.</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4 text-sm leading-7 text-slate-600">
                    <p>
                      Agriculture employs a massive majority of the population, but its contribution to GDP is materially lower than its share of labor participation.
                    </p>
                    <p>
                      That imbalance is used here as evidence that the sector needs technological intervention, better routing, and stronger commercial coordination rather than simple expansion of existing fragmented trade practices.
                    </p>
                    <div className="rounded-2xl bg-slate-100 p-5">
                      <p className="font-semibold text-slate-900">Core signal</p>
                      <p className="mt-2">
                        Large employment share plus lower output efficiency implies a modernization gap that digital coordination tools may help address.
                      </p>
                    </div>
                    <div className="flex items-center justify-center pt-2">
                      <div
                        className="relative flex h-56 w-56 items-center justify-center rounded-full"
                        style={{
                          background:
                            "conic-gradient(#22c55e 0deg 216deg, #bbf7d0 216deg 360deg)",
                        }}
                      >
                        <div className="flex h-36 w-36 flex-col items-center justify-center rounded-full bg-white text-center">
                          <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Employment</p>
                          <p className="text-3xl font-semibold text-slate-950">60%</p>
                        </div>
                      </div>
                    </div>
                    <div className="space-y-3">
                      <div>
                        <div className="mb-1 flex justify-between text-sm text-slate-600">
                          <span>Agriculture employment</span>
                          <span>60%</span>
                        </div>
                        <div className="h-3 rounded-full bg-slate-200">
                          <div className="h-3 w-[60%] rounded-full bg-emerald-500" />
                        </div>
                      </div>
                      <div>
                        <div className="mb-1 flex justify-between text-sm text-slate-600">
                          <span>Agriculture GDP contribution</span>
                          <span>24%</span>
                        </div>
                        <div className="h-3 rounded-full bg-slate-200">
                          <div className="h-3 w-[24%] rounded-full bg-sky-500" />
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="grid gap-6 xl:grid-cols-2">
                <Card className="border-0 bg-emerald-50/80 shadow-md">
                  <CardHeader>
                    <CardTitle className="text-2xl text-slate-950">The problem: the “Bicholiya” tax</CardTitle>
                    <CardDescription>How fragmentation and layered intermediation damage grower economics.</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4 text-sm leading-6 text-slate-700">
                    <p>
                      The current supply chain is highly fragmented. Farmers often lack strong market information, which pushes them to sell to local collectors at depressed rates.
                    </p>
                    <p>
                      Each additional layer adds markup, raising end prices while leaving growers with poverty-level margins.
                    </p>
                    <div className="space-y-3">
                      {geminiProblemFlow.map((item, index) => (
                        <div key={item.actor}>
                          <div className="flex items-center justify-between rounded-2xl bg-white px-4 py-4 shadow-sm">
                            <p className="font-semibold text-slate-900">{item.actor}</p>
                            <span className={`rounded-full px-3 py-1 text-xs font-semibold ${item.accent}`}>{item.note}</span>
                          </div>
                          {index < geminiProblemFlow.length - 1 ? (
                            <div className="py-2 text-center text-slate-400">↓</div>
                          ) : null}
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-0 bg-white/90 shadow-md">
                  <CardHeader>
                    <CardTitle className="text-2xl text-slate-950">Price escalation per kg</CardTitle>
                    <CardDescription>Tomato example from the Gemini analysis.</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {geminiMarkup.map((item) => (
                      <div key={item.label} className="space-y-2 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4">
                        <div className="flex items-center justify-between">
                          <p className="font-medium text-slate-700">{item.label}</p>
                          <p className="font-semibold text-slate-950">{item.value}</p>
                        </div>
                        <div className="h-3 rounded-full bg-slate-200">
                          <div
                            className={`h-3 rounded-full ${item.label === "Farmer Revenue"
                              ? "w-[30%] bg-emerald-500"
                              : item.label === "Local Collector Markup"
                                ? "w-[15%] bg-amber-400"
                                : item.label === "Kalimati Syndicate Markup"
                                  ? "w-[35%] bg-rose-500"
                                  : "w-[20%] bg-sky-500"
                              }`}
                          />
                        </div>
                      </div>
                    ))}
                    <p className="pt-2 text-sm leading-6 text-slate-500">
                      This framing emphasizes how value is extracted at each layer of the traditional chain before produce reaches retail.
                    </p>
                  </CardContent>
                </Card>
              </div>

              <div className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
                <Card className="border-0 bg-slate-950 text-white shadow-md">
                  <CardHeader>
                    <CardTitle className="text-2xl">The solution: direct e-commerce</CardTitle>
                    <CardDescription className="text-slate-300">
                      A direct Farmer-to-Wholesaler routing model with platform support.
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-5 text-sm leading-6 text-slate-300">
                    <p>
                      By implementing a B2B platform, intermediate layers are reduced. The application serves as a matching engine, logistics coordinator, and payment escrow, ensuring farmers get paid more fairly while wholesalers receive fresh produce faster.
                    </p>
                    <ul className="space-y-3">
                      {geminiSolutionPoints.map((point) => (
                        <li key={point} className="rounded-2xl bg-white/5 px-4 py-3">
                          {point}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>

                <Card className="border-0 bg-white/90 shadow-md">
                  <CardHeader>
                    <CardTitle className="text-2xl text-slate-950">Illustrative trade outcome</CardTitle>
                    <CardDescription>How the Gemini concept frames platform value distribution.</CardDescription>
                  </CardHeader>
                  <CardContent className="grid grid-cols-3 gap-4 rounded-3xl bg-slate-950 p-6 text-center text-white">
                    <div className="space-y-2">
                      <p className="text-4xl">👨‍🌾</p>
                      <p className="font-semibold">Farmer</p>
                      <p className="text-sm text-emerald-300">+30% Profit</p>
                    </div>
                    <div className="space-y-2">
                      <div className="rounded-full bg-sky-400 px-4 py-2 font-black text-slate-950">APP</div>
                      <p className="text-xs text-slate-300">Logistics &amp; Escrow</p>
                    </div>
                    <div className="space-y-2">
                      <p className="text-4xl">🏢</p>
                      <p className="font-semibold">Wholesaler</p>
                      <p className="text-sm text-sky-300">-15% Cost</p>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="grid gap-6 xl:grid-cols-2">
                <Card className="border-0 bg-white/90 shadow-md">
                  <CardHeader>
                    <CardTitle className="text-2xl text-slate-950">Feasibility and capital pooling</CardTitle>
                    <CardDescription>How the Gemini material frames fundability.</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4 text-sm leading-6 text-slate-600">
                    <p>
                      The intersection of agritech and impact investing makes the concept highly fundable in this analysis.
                    </p>
                    <p>
                      Grants and venture funds in Nepal are positioned as active seekers of models that digitize traditional sectors and improve rural livelihoods.
                    </p>
                    <div className="rounded-2xl bg-slate-100 p-5">
                      <p className="font-semibold text-slate-900">Funding thesis</p>
                      <p className="mt-2">
                        The strongest capital story combines agricultural modernization, measurable livelihood impact, and a clear technology-enabled coordination model.
                      </p>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-0 bg-white/90 shadow-md">
                  <CardHeader>
                    <CardTitle className="text-2xl text-slate-950">Target funding avenues</CardTitle>
                    <CardDescription>Likelihood and impact framing from the Gemini analysis.</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {geminiFundingScores.map((item) => (
                      <div key={item.label} className="space-y-2 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4">
                        <div className="flex items-center justify-between">
                          <p className="font-medium text-slate-700">{item.label}</p>
                          <p className="font-semibold text-slate-950">{item.score}</p>
                        </div>
                        <div className="h-3 rounded-full bg-slate-200">
                          <div
                            className="h-3 rounded-full bg-sky-500"
                            style={{ width: `${Number.parseFloat(item.score) * 10}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>

              <Card className="border-0 bg-white/90 shadow-md">
                <CardHeader>
                  <CardTitle className="text-2xl text-slate-950">Grants and VC overview</CardTitle>
                  <CardDescription>Funding notes preserved from the Gemini material.</CardDescription>
                </CardHeader>
                <CardContent className="grid gap-4 md:grid-cols-3">
                  {geminiFundingNotes.map((item) => (
                    <Card key={item.title} className="border-l-4 border-l-sky-500 shadow-none">
                      <CardHeader>
                        <CardTitle className="text-lg text-slate-900">{item.title}</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm leading-6 text-slate-600">{item.description}</p>
                      </CardContent>
                    </Card>
                  ))}
                </CardContent>
              </Card>

              <Card className="border-0 bg-slate-950 text-white shadow-md">
                <CardContent className="space-y-3 p-6">
                  <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Source note</p>
                  <p className="text-sm leading-7 text-slate-300">
                    This section was adapted from the content in `gemini_research.html` and reformatted to match the structure and presentation style used across the research workspace.
                  </p>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="chatgpt">
            <div className="space-y-6">
              <Card className="overflow-hidden border-0 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white shadow-2xl">
                <CardContent className="grid gap-8 p-8 md:grid-cols-[1.15fr_0.85fr] md:p-10">
                  <div className="space-y-6">
                    <Badge variant="outline" className="border-slate-400/40 bg-slate-400/10 text-slate-100">
                      ChatGPT Research
                    </Badge>
                    <div className="space-y-4">
                      <p className="text-sm font-medium uppercase tracking-[0.24em] text-slate-400">
                        Stakeholder guide for Nepal agri-commerce platform planning
                      </p>
                      <h2 className="text-3xl font-semibold leading-tight md:text-4xl">
                        A structured digital trade platform for Nepal’s agriculture sector
                      </h2>
                      <p className="max-w-3xl text-base leading-7 text-slate-300 md:text-lg">
                        This guide synthesizes research on Nepal’s agricultural market, ongoing bottlenecks, government and donor interventions, capital pathways, execution risks, and a staged plan for building a web and mobile platform that connects farmers, producer groups, wholesalers, logistics providers, storage operators, and institutional stakeholders.
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-3">
                      <Button className="bg-white text-slate-950 hover:bg-slate-200">View execution flow</Button>
                      <Button variant="outline" className="border-slate-500 text-white hover:bg-white/10">
                        Open research sources
                      </Button>
                    </div>
                  </div>

                  <Card className="border border-white/10 bg-white/5 text-white shadow-none">
                    <CardHeader>
                      <CardTitle className="text-2xl">Core stakeholder thesis</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4 text-sm leading-6 text-slate-200">
                      <p>
                        The opportunity is strongest when the platform is positioned as a managed B2B agri-trade system rather than a generic e-commerce marketplace.
                      </p>
                      <p>
                        The goal is not to eliminate every intermediary. The goal is to reduce opacity, improve price discovery, formalize service roles, coordinate logistics, and make fragmented producers commercially reliable.
                      </p>
                      <ul className="space-y-2 text-slate-300">
                        <li>Primary market fit: producer groups, co-ops, collection centers, wholesalers, processors, institutional buyers</li>
                        <li>Best early model: one corridor, limited commodities, verified trade flow, partner-led logistics</li>
                        <li>Strongest value lever: reduced spoilage, better coordination, clearer pricing, and auditable transactions</li>
                      </ul>
                    </CardContent>
                  </Card>
                </CardContent>
              </Card>

              <Card className="border-0 bg-white/90 shadow-md">
                <CardHeader>
                  <CardTitle className="text-2xl text-slate-950">Market baseline</CardTitle>
                  <CardDescription>Why the market matters and why it is structurally difficult.</CardDescription>
                </CardHeader>
                <CardContent className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                  {chatgptMarketStats.map((item) => (
                    <Card key={item.title} className="border border-slate-200 shadow-none">
                      <CardContent className="space-y-4 p-5">
                        <Badge variant="outline">{item.label}</Badge>
                        <div>
                          <p className="text-sm text-slate-500">{item.title}</p>
                          <p className="mt-1 text-3xl font-semibold text-slate-950">{item.value}</p>
                        </div>
                        <p className="text-sm leading-6 text-slate-600">{item.explanation}</p>
                        <a href={item.sourceLink} target="_blank" rel="noreferrer" className="text-sm font-medium text-emerald-700 underline underline-offset-4">
                          {item.sourceLabel}
                        </a>
                      </CardContent>
                    </Card>
                  ))}
                </CardContent>
              </Card>

              <div className="grid gap-6 xl:grid-cols-2">
                <Card className="border-0 bg-white/90 shadow-md">
                  <CardHeader>
                    <CardTitle className="text-2xl text-slate-950">Structural problems</CardTitle>
                    <CardDescription>Main market failures the platform must solve.</CardDescription>
                  </CardHeader>
                  <CardContent className="grid gap-4">
                    {chatgptProblems.map((item) => (
                      <Card key={item.title} className="border-l-4 border-l-amber-500 shadow-none">
                        <CardHeader>
                          <CardTitle className="text-lg text-slate-900">{item.title}</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3 text-sm leading-6 text-slate-600">
                          <p>{item.description}</p>
                          <div className="rounded-xl bg-amber-50 px-4 py-3">{item.issue}</div>
                          <div className="rounded-xl bg-emerald-50 px-4 py-3">{item.response}</div>
                          <div className="rounded-xl bg-slate-100 px-4 py-3">{item.need}</div>
                        </CardContent>
                      </Card>
                    ))}
                  </CardContent>
                </Card>

                <Card className="border-0 bg-white/90 shadow-md">
                  <CardHeader>
                    <CardTitle className="text-2xl text-slate-950">Evidence and research lessons</CardTitle>
                    <CardDescription>Signals from government, donor, and intervention history.</CardDescription>
                  </CardHeader>
                  <CardContent className="grid gap-4">
                    {chatgptEvidence.map((item) => (
                      <Card key={item.title} className="border border-slate-200 shadow-none">
                        <CardContent className="space-y-3 p-5">
                          <p className="text-lg font-semibold text-slate-900">{item.title}</p>
                          <p className="text-sm leading-6 text-slate-600">{item.description}</p>
                        </CardContent>
                      </Card>
                    ))}
                  </CardContent>
                </Card>
              </div>

              <Card className="border-0 bg-white/90 shadow-md">
                <CardHeader>
                  <CardTitle className="text-2xl text-slate-950">Recommended solution</CardTitle>
                  <CardDescription>What the application should actually include.</CardDescription>
                </CardHeader>
                <CardContent className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                  {chatgptSolutionCards.map((card) => (
                    <Card key={card.title} className="border border-slate-200 shadow-none">
                      <CardHeader>
                        <CardTitle className="text-lg text-slate-900">{card.title}</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <ul className="space-y-2 text-sm leading-6 text-slate-600">
                          {card.points.map((point) => (
                            <li key={point}>{point}</li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>
                  ))}
                </CardContent>
              </Card>

              <div className="grid gap-6 xl:grid-cols-2">
                <Card className="border-0 bg-white/90 shadow-md">
                  <CardHeader>
                    <CardTitle className="text-2xl text-slate-950">Feasibility verdict</CardTitle>
                    <CardDescription>Stakeholder-facing feasibility guidance.</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4 text-sm leading-6 text-slate-600">
                    <p>
                      The initiative is commercially plausible in Nepal when structured as a producer-group-enabled managed marketplace focused on verification, logistics orchestration, loss reduction, and transparent service roles.
                    </p>
                    <p>
                      It becomes materially weaker when framed as a generic two-sided marketplace with no operational backbone.
                    </p>
                    <ul className="space-y-2">
                      <li>Best initial operating model: managed B2B marketplace</li>
                      <li>Best seller identity: co-op, producer group, or collection center</li>
                      <li>Best growth path: corridor-by-corridor expansion after proving repeat trade</li>
                    </ul>
                  </CardContent>
                </Card>

                <Card className="border-0 bg-white/90 shadow-md">
                  <CardHeader>
                    <CardTitle className="text-2xl text-slate-950">Conditions required for success</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3 text-sm leading-6 text-slate-600">
                      <li>Limit launch scope to one corridor and a narrow commodity set</li>
                      <li>Define trade standards before scale</li>
                      <li>Build logistics and grievance workflows before promising scale</li>
                      <li>Use measurable milestones before offering embedded finance</li>
                      <li>Convert field actors into transparent service partners instead of treating them only as obstacles</li>
                    </ul>
                  </CardContent>
                </Card>
              </div>

              <Card className="border-0 bg-white/90 shadow-md">
                <CardHeader>
                  <CardTitle className="text-2xl text-slate-950">Decision framework</CardTitle>
                  <CardDescription>Major strategic questions and suggested direction.</CardDescription>
                </CardHeader>
                <CardContent className="grid gap-4">
                  {chatgptDecisionCards.map((item) => (
                    <Card key={item.question} className="border border-slate-200 shadow-none">
                      <CardContent className="space-y-4 p-5">
                        <div>
                          <p className="text-lg font-semibold text-slate-900">{item.question}</p>
                          <p className="mt-2 text-sm leading-6 text-slate-600">{item.explanation}</p>
                        </div>
                        <div className="rounded-2xl bg-emerald-50 p-4">
                          <p className="text-sm font-semibold text-emerald-800">Suggestion</p>
                          <p className="mt-1 text-sm leading-6 text-emerald-900">{item.suggestion}</p>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </CardContent>
              </Card>

              <Card className="border-0 bg-white/90 shadow-md">
                <CardHeader>
                  <CardTitle className="text-2xl text-slate-950">Execution flow</CardTitle>
                  <CardDescription>Step-by-step success path from planning to implementation.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {chatgptExecutionFlow.map((item) => (
                    <div key={item.step} className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
                      <div className="mb-4 flex items-center gap-3">
                        <div className="flex size-11 items-center justify-center rounded-full bg-slate-950 text-sm font-semibold text-white">
                          {item.step}
                        </div>
                        <p className="text-lg font-semibold text-slate-900">{item.title}</p>
                      </div>
                      <ul className="space-y-2 text-sm leading-6 text-slate-600">
                        {item.points.map((point) => (
                          <li key={point}>{point}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <div className="grid gap-6 xl:grid-cols-2">
                <Card className="border-0 bg-white/90 shadow-md">
                  <CardHeader>
                    <CardTitle className="text-2xl text-slate-950">Funding and monetization</CardTitle>
                    <CardDescription>Capital pathways and revenue logic.</CardDescription>
                  </CardHeader>
                  <CardContent className="grid gap-4">
                    {chatgptFundingCards.map((item) => (
                      <Card key={item.title} className="border border-slate-200 shadow-none">
                        <CardHeader>
                          <CardTitle className="text-lg text-slate-900">{item.title}</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <ul className="space-y-2 text-sm leading-6 text-slate-600">
                            {item.points.map((point) => (
                              <li key={point}>{point}</li>
                            ))}
                          </ul>
                        </CardContent>
                      </Card>
                    ))}
                  </CardContent>
                </Card>

                <Card className="border-0 bg-white/90 shadow-md">
                  <CardHeader>
                    <CardTitle className="text-2xl text-slate-950">Risk register</CardTitle>
                    <CardDescription>Major ways the project can fail.</CardDescription>
                  </CardHeader>
                  <CardContent className="grid gap-4">
                    {chatgptRiskCards.map((item) => (
                      <Card key={item.title} className="border-l-4 border-l-rose-500 shadow-none">
                        <CardHeader>
                          <CardTitle className="text-lg text-slate-900">{item.title}</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <p className="text-sm leading-6 text-slate-600">{item.description}</p>
                        </CardContent>
                      </Card>
                    ))}
                  </CardContent>
                </Card>
              </div>

              <Card className="border-0 bg-white/90 shadow-md">
                <CardHeader>
                  <CardTitle className="text-2xl text-slate-950">Sources</CardTitle>
                  <CardDescription>Inspectable linked references used in the ChatGPT research section.</CardDescription>
                </CardHeader>
                <CardContent className="grid gap-3">
                  {chatgptSources.map((source) => (
                    <a
                      key={source.link}
                      href={source.link}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4 text-sm font-medium leading-6 text-slate-700 transition hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-800"
                    >
                      {source.label}
                    </a>
                  ))}
                </CardContent>
              </Card>

              <Card className="border-0 bg-slate-950 text-white shadow-md">
                <CardContent className="space-y-4 p-6">
                  <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Footer note</p>
                  <p className="max-w-4xl text-sm leading-7 text-slate-300">
                    This guide is written for project stakeholders and is intended to support planning, partner discussions, product scoping, capital preparation, and execution sequencing for a Nepal agri-commerce web and mobile platform.
                  </p>
                  <p className="text-xs text-slate-500">Nepal Agri-Commerce Stakeholder Guide</p>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="claude">
            <div className="space-y-6">
              <Card className="overflow-hidden border-0 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white shadow-2xl">
                <CardContent className="grid gap-8 p-8 md:grid-cols-[1.05fr_0.95fr] md:p-10">
                  <div className="space-y-5">
                    <Badge variant="outline" className="border-white/20 bg-white/5 text-white">
                      Claude Research
                    </Badge>
                    <div className="space-y-4">
                      <p className="text-sm font-medium uppercase tracking-[0.24em] text-slate-400">
                        Deep Research Report
                      </p>
                      <h2 className="text-3xl font-semibold leading-tight md:text-4xl">
                        Nepal Agri E-Commerce Platform: B2B farmer-to-wholesaler marketplace
                      </h2>
                      <p className="max-w-3xl text-base leading-7 text-slate-300 md:text-lg">
                        Claude’s research frames the platform as a high-impact, fundable, and commercially viable response to deep structural inefficiencies in Nepal’s agriculture market, with farmer onboarding as the decisive execution challenge.
                      </p>
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                      {claudeSummaryStats.slice(0, 2).map((item) => (
                        <div key={item.title} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                          <div className="mb-3 flex items-center gap-3">
                            <item.icon className="size-5 text-emerald-300" />
                            <p className="text-sm text-slate-300">{item.title}</p>
                          </div>
                          <p className="text-3xl font-semibold">{item.value}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="space-y-4">
                    <img
                      src="https://d2xsxph8kpxj0f.cloudfront.net/310519663534624556/Kmz4RdYd5nCAZWATjGDbrC/market-opportunities-GEfUmLPz3hazXEVWZfnxct.webp"
                      alt="Agriculture market network"
                      className="h-72 w-full rounded-3xl object-cover"
                    />
                    <Card className="border border-white/10 bg-white/5 text-white shadow-none">
                      <CardHeader>
                        <CardTitle className="text-xl">Overall verdict</CardTitle>
                      </CardHeader>
                      <CardContent className="text-sm leading-6 text-slate-300">
                        This is a high-impact, commercially viable, and fundable project if execution remains disciplined and onboarding strategy is localized, bilingual, and operationally grounded.
                      </CardContent>
                    </Card>
                  </div>
                </CardContent>
              </Card>

              <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                {claudeSummaryStats.map((item) => (
                  <Card key={item.title} className="border-0 bg-white/90 shadow-md">
                    <CardContent className="space-y-4 p-6">
                      <div className="flex size-12 items-center justify-center rounded-2xl bg-slate-100">
                        <item.icon className="size-6 text-slate-800" />
                      </div>
                      <div>
                        <p className="text-sm text-slate-500">{item.title}</p>
                        <p className="mt-1 text-3xl font-semibold text-slate-950">{item.value}</p>
                      </div>
                      <p className="text-sm leading-6 text-slate-600">{item.description}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <div className="grid gap-6 xl:grid-cols-[1fr_1fr]">
                <Card className="border-0 bg-white/90 shadow-md">
                  <CardHeader>
                    <CardTitle className="text-2xl text-slate-950">Market overview</CardTitle>
                    <CardDescription>The macro picture and the scale of the opportunity.</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4 text-sm leading-7 text-slate-600">
                    <p>
                      Nepal’s agricultural sector contributes roughly a quarter of GDP and supports the majority of agricultural households, yet it remains underperforming and underfunded relative to its national importance.
                    </p>
                    <p>
                      Claude’s analysis highlights a large market opportunity: agricultural value added around USD 5.5 billion, heavy Kathmandu market throughput, large import substitution potential, and a commercialization gap because only about 44.7% of entities are commercialized.
                    </p>
                    <div className="rounded-2xl bg-slate-100 p-5">
                      <p className="font-semibold text-slate-900">Key implication</p>
                      <p className="mt-2">
                        The sector is big enough to matter nationally, inefficient enough to justify intervention, and fragmented enough that commercialization infrastructure can create disproportionate value.
                      </p>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-0 bg-white/90 shadow-md">
                  <CardHeader>
                    <CardTitle className="text-2xl text-slate-950">Produce zones by region</CardTitle>
                    <CardDescription>Regional specialization from the Claude report.</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {claudeProduceZones.map((item) => (
                      <div key={item.region} className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                        <p className="font-semibold text-slate-900">{item.region}</p>
                        <p className="mt-1 text-sm leading-6 text-slate-600">{item.produce}</p>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>

              <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
                <Card className="border-0 bg-rose-50/80 shadow-md">
                  <CardHeader>
                    <CardTitle className="text-2xl text-slate-950">The core problem: middlemen and price exploitation</CardTitle>
                    <CardDescription>The fundamental market failure the platform is meant to address.</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-5">
                    <div className="rounded-2xl bg-white p-5 shadow-sm">
                      <p className="text-sm font-semibold uppercase tracking-[0.18em] text-rose-600">7-layer supply chain</p>
                      <div className="mt-4 flex flex-wrap items-center gap-3 text-sm font-medium text-slate-700">
                        <span className="rounded-full bg-slate-100 px-3 py-2">Farmer</span>
                        <MoveRight className="size-4 text-slate-400" />
                        <span className="rounded-full bg-slate-100 px-3 py-2">Local Trader</span>
                        <MoveRight className="size-4 text-slate-400" />
                        <span className="rounded-full bg-slate-100 px-3 py-2">Regional Collector</span>
                        <MoveRight className="size-4 text-slate-400" />
                        <span className="rounded-full bg-slate-100 px-3 py-2">Distributor</span>
                        <MoveRight className="size-4 text-slate-400" />
                        <span className="rounded-full bg-slate-100 px-3 py-2">Wholesale Agent</span>
                        <MoveRight className="size-4 text-slate-400" />
                        <span className="rounded-full bg-slate-100 px-3 py-2">Wholesaler</span>
                        <MoveRight className="size-4 text-slate-400" />
                        <span className="rounded-full bg-slate-100 px-3 py-2">Retailer</span>
                        <MoveRight className="size-4 text-slate-400" />
                        <span className="rounded-full bg-rose-100 px-3 py-2 text-rose-700">Consumer</span>
                      </div>
                    </div>
                    <div className="rounded-2xl bg-white p-5 shadow-sm">
                      <p className="text-lg font-semibold text-slate-900">Price distortion example</p>
                      <p className="mt-2 text-sm leading-6 text-slate-600">
                        A product with a farm gate price of Rs 10 can reach Rs 70 by the time it reaches the consumer, leaving farmers with only a fraction of final value.
                      </p>
                      <div className="mt-4 h-4 rounded-full bg-slate-200">
                        <div className="h-4 w-[14%] rounded-full bg-emerald-500" />
                      </div>
                      <div className="mt-2 flex justify-between text-xs text-slate-500">
                        <span>Farmer share</span>
                        <span>Consumer end price</span>
                      </div>
                    </div>
                    <div className="grid gap-3">
                      {claudeMiddlemenCases.map((item) => (
                        <div key={item} className="rounded-2xl bg-white px-4 py-4 text-sm leading-6 text-slate-700 shadow-sm">
                          {item}
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-0 bg-white/90 shadow-md">
                  <CardHeader>
                    <CardTitle className="text-2xl text-slate-950">Post-harvest loss and market concentration</CardTitle>
                    <CardDescription>Why physical losses compound pricing failures.</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                      <p className="text-sm text-slate-500">Documented fruit and vegetable loss</p>
                      <p className="mt-1 text-4xl font-semibold text-slate-950">20–50%</p>
                      <p className="mt-2 text-sm leading-6 text-slate-600">
                        Under adverse conditions, losses can exceed 50%, especially where storage, handling, and routing are weak.
                      </p>
                    </div>
                    <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                      <p className="text-sm text-slate-500">Freshktm proof point</p>
                      <p className="mt-1 text-4xl font-semibold text-slate-950">&lt;5%</p>
                      <p className="mt-2 text-sm leading-6 text-slate-600">
                        Claude highlights Freshktm’s supply chain as evidence that operational coordination can dramatically reduce loss.
                      </p>
                    </div>
                    <div className="rounded-2xl bg-slate-950 p-5 text-white">
                      <p className="font-semibold">Commercial takeaway</p>
                      <p className="mt-2 text-sm leading-6 text-slate-300">
                        Matching speed, quality verification, and logistics orchestration are not adjacent features. They are central to value creation.
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="grid gap-6 xl:grid-cols-3">
                {claudeInfrastructureCards.map((item) => (
                  <Card key={item.title} className="border-0 bg-white/90 shadow-md">
                    <CardContent className="space-y-4 p-6">
                      <div className="flex size-12 items-center justify-center rounded-2xl bg-slate-100">
                        <item.icon className="size-6 text-slate-800" />
                      </div>
                      <p className="text-xl font-semibold text-slate-950">{item.title}</p>
                      <p className="text-sm leading-6 text-slate-600">{item.description}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <div className="grid gap-6 xl:grid-cols-3">
                {claudeDigitalCards.map((item) => (
                  <Card key={item.title} className="border-0 bg-white/90 shadow-md">
                    <CardHeader>
                      <div className="flex items-center gap-3">
                        <div className="flex size-11 items-center justify-center rounded-2xl bg-slate-100">
                          <item.icon className="size-5 text-slate-800" />
                        </div>
                        <CardTitle className="text-xl text-slate-950">{item.title}</CardTitle>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2 text-sm leading-6 text-slate-600">
                        {item.points.map((point) => (
                          <li key={point}>{point}</li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <Card className="border-0 bg-white/90 shadow-md">
                <CardHeader>
                  <CardTitle className="text-2xl text-slate-950">Government policies and initiatives</CardTitle>
                  <CardDescription>Policy alignment highlighted in the Claude research.</CardDescription>
                </CardHeader>
                <CardContent className="grid gap-4 md:grid-cols-2">
                  {claudePolicyCards.map((item) => (
                    <Card key={item.title} className="border-l-4 border-l-emerald-500 shadow-none">
                      <CardHeader>
                        <CardTitle className="text-lg text-slate-900">{item.title}</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm leading-6 text-slate-600">{item.description}</p>
                      </CardContent>
                    </Card>
                  ))}
                </CardContent>
              </Card>

              <Card className="border-0 bg-white/90 shadow-md">
                <CardHeader>
                  <CardTitle className="text-2xl text-slate-950">Private sector and NGO lessons</CardTitle>
                  <CardDescription>What worked, what did not, and what that means for execution.</CardDescription>
                </CardHeader>
                <CardContent className="grid gap-4 md:grid-cols-2">
                  {claudeInitiativeCards.map((item) => (
                    <Card key={item.title} className="border border-slate-200 shadow-none">
                      <CardContent className="space-y-3 p-5">
                        <div className="flex items-center justify-between">
                          <p className="text-lg font-semibold text-slate-900">{item.title}</p>
                          <Badge variant="outline">{item.result}</Badge>
                        </div>
                        <p className="text-sm leading-6 text-slate-600">{item.description}</p>
                      </CardContent>
                    </Card>
                  ))}
                </CardContent>
              </Card>

              <div className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
                <Card className="border-0 bg-white/90 shadow-md">
                  <CardHeader>
                    <CardTitle className="text-2xl text-slate-950">Competitive landscape</CardTitle>
                    <CardDescription>The current Nepal-specific gap.</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {claudeCompetitiveRows.map((row) => (
                      <div key={row.platform} className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                        <div className="flex items-center justify-between gap-4">
                          <p className="font-semibold text-slate-900">{row.platform}</p>
                          <Badge variant="outline">{row.status}</Badge>
                        </div>
                        <p className="mt-2 text-sm text-slate-600">Model: {row.model}</p>
                        <p className="mt-1 text-sm leading-6 text-slate-600">Gap: {row.gap}</p>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                <Card className="border-0 bg-white/90 shadow-md">
                  <CardHeader>
                    <CardTitle className="text-2xl text-slate-950">How the platform covers the gaps</CardTitle>
                    <CardDescription>Problem-to-feature mapping from the Claude report.</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {claudeGapMapping.map((item) => (
                      <div key={item.problem} className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                        <p className="font-semibold text-slate-900">{item.problem}</p>
                        <p className="mt-2 text-sm leading-6 text-slate-600">{item.feature}</p>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>

              <div className="grid gap-6 xl:grid-cols-[1fr_1fr]">
                <Card className="border-0 bg-white/90 shadow-md">
                  <CardHeader>
                    <CardTitle className="text-2xl text-slate-950">Feasibility assessment</CardTitle>
                    <CardDescription>Risk-adjusted feasibility score: 7/10.</CardDescription>
                  </CardHeader>
                  <CardContent className="grid gap-4">
                    {claudeFeasibility.map((item) => (
                      <Card key={item.title} className="border border-slate-200 shadow-none">
                        <CardContent className="space-y-3 p-5">
                          <div className="flex items-center justify-between">
                            <p className="text-lg font-semibold text-slate-900">{item.title}</p>
                            <Badge className={item.rating === "High" ? "bg-emerald-600 text-white hover:bg-emerald-600" : "bg-amber-500 text-white hover:bg-amber-500"}>
                              {item.rating}
                            </Badge>
                          </div>
                          <p className="text-sm leading-6 text-slate-600">{item.description}</p>
                        </CardContent>
                      </Card>
                    ))}
                  </CardContent>
                </Card>

                <Card className="border-0 bg-white/90 shadow-md">
                  <CardHeader>
                    <CardTitle className="text-2xl text-slate-950">Revenue model and projections</CardTitle>
                    <CardDescription>Commission-led model with secondary revenue expansion.</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="rounded-2xl bg-slate-100 p-5">
                      <p className="font-semibold text-slate-900">Primary revenue</p>
                      <p className="mt-2 text-sm leading-6 text-slate-600">
                        Recommended transaction commission is 2–4% of GMV, with 3% presented as the working planning assumption.
                      </p>
                    </div>
                    <ul className="space-y-2 text-sm leading-6 text-slate-600">
                      {claudeRevenueStreams.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                    <div className="space-y-3">
                      {claudeFinancialModel.map((item) => (
                        <div key={item.year} className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                          <div className="flex items-center justify-between">
                            <p className="font-semibold text-slate-900">{item.year}</p>
                            <p className="text-sm text-slate-500">{item.tx}</p>
                          </div>
                          <p className="mt-2 text-sm text-slate-600">GMV: {item.gmv}</p>
                          <p className="text-sm text-slate-600">Monthly revenue: {item.revenue}</p>
                          <p className="text-sm text-slate-600">Annual revenue: {item.annual}</p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
                <Card className="border-0 bg-white/90 shadow-md">
                  <CardHeader>
                    <CardTitle className="text-2xl text-slate-950">Funding and grant opportunities</CardTitle>
                    <CardDescription>Capital sources and sequencing from the Claude report.</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {claudeFundingSources.map((item) => (
                      <div key={item} className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4">
                        <Landmark className="mt-1 size-4 shrink-0 text-slate-500" />
                        <p className="text-sm leading-6 text-slate-600">{item}</p>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                <Card className="border-0 bg-white/90 shadow-md">
                  <CardHeader>
                    <CardTitle className="text-2xl text-slate-950">Funding sequence</CardTitle>
                    <CardDescription>Recommended staged financing path.</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {claudeFundingSequence.map((item) => (
                      <div key={item.phase} className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                        <div className="flex items-center justify-between">
                          <p className="font-semibold text-slate-900">{item.phase}</p>
                          <Badge variant="outline">{item.timing}</Badge>
                        </div>
                        <p className="mt-2 text-sm leading-6 text-slate-600">{item.plan}</p>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>

              <Card className="border-0 bg-white/90 shadow-md">
                <CardHeader>
                  <CardTitle className="text-2xl text-slate-950">Key risks and mitigation strategies</CardTitle>
                  <CardDescription>The major failure modes identified in the Claude report.</CardDescription>
                </CardHeader>
                <CardContent className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                  {claudeRisks.map((item) => (
                    <Card key={item.title} className="border-l-4 border-l-rose-500 shadow-none">
                      <CardContent className="space-y-3 p-5">
                        <div className="flex items-center justify-between gap-3">
                          <p className="text-lg font-semibold text-slate-900">{item.title}</p>
                          <ShieldCheck className="size-5 text-rose-500" />
                        </div>
                        <div className="flex gap-2 text-xs">
                          <Badge variant="outline">Likelihood: {item.likelihood}</Badge>
                          <Badge variant="outline">Impact: {item.impact}</Badge>
                        </div>
                        <p className="text-sm leading-6 text-slate-600">{item.mitigation}</p>
                      </CardContent>
                    </Card>
                  ))}
                </CardContent>
              </Card>

              <div className="grid gap-6 xl:grid-cols-[1fr_1fr]">
                <Card className="border-0 bg-white/90 shadow-md">
                  <CardHeader>
                    <CardTitle className="text-2xl text-slate-950">Strategic recommendations</CardTitle>
                    <CardDescription>Immediate actions for the next 0–3 months.</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {claudeRecommendations.map((item) => (
                      <div key={item} className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4">
                        <ClipboardCheck className="mt-1 size-4 shrink-0 text-emerald-600" />
                        <p className="text-sm leading-6 text-slate-600">{item}</p>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                <Card className="border-0 bg-white/90 shadow-md">
                  <CardHeader>
                    <CardTitle className="text-2xl text-slate-950">MVP feature roadmap</CardTitle>
                    <CardDescription>Versioned product scope from the report.</CardDescription>
                  </CardHeader>
                  <CardContent className="grid gap-4">
                    {claudeMvpPhases.map((phase) => (
                      <Card key={phase.title} className="border border-slate-200 shadow-none">
                        <CardHeader>
                          <CardTitle className="text-lg text-slate-900">{phase.title}</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <ul className="space-y-2 text-sm leading-6 text-slate-600">
                            {phase.points.map((point) => (
                              <li key={point}>{point}</li>
                            ))}
                          </ul>
                        </CardContent>
                      </Card>
                    ))}
                  </CardContent>
                </Card>
              </div>

              <div className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
                <Card className="border-0 bg-white/90 shadow-md">
                  <CardHeader>
                    <CardTitle className="text-2xl text-slate-950">Geographic rollout strategy</CardTitle>
                    <CardDescription>Expansion sequence recommended by Claude.</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {claudeRollout.map((item) => (
                      <div key={item.phase} className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                        <div className="flex items-center justify-between">
                          <p className="font-semibold text-slate-900">{item.phase}</p>
                          <MapPinned className="size-4 text-slate-500" />
                        </div>
                        <p className="mt-2 text-sm font-medium text-slate-700">{item.geography}</p>
                        <p className="mt-1 text-sm leading-6 text-slate-600">{item.note}</p>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                <Card className="border-0 bg-slate-950 text-white shadow-md">
                  <CardHeader>
                    <CardTitle className="text-2xl">Strategic positioning</CardTitle>
                    <CardDescription className="text-slate-400">How the project should be framed publicly.</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-5 text-sm leading-6 text-slate-300">
                    <div className="rounded-2xl bg-white/5 p-4">
                      <p className="font-semibold text-rose-300">Do not say</p>
                      <p className="mt-2">“We eliminate middlemen.”</p>
                    </div>
                    <div className="rounded-2xl bg-white/5 p-4">
                      <p className="font-semibold text-emerald-300">Do say</p>
                      <p className="mt-2">“We connect farmers directly with wholesalers, so both sides get a fair deal.”</p>
                    </div>
                    <div className="rounded-2xl bg-white/5 p-4">
                      <p className="font-semibold">Priority partnerships</p>
                      <p className="mt-2">
                        Kalimati market committee, cooperative federation, FNCCI, USAID/CEAPRED, eSewa, Khalti, Pick &amp; Drop, and agricultural extension offices.
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card className="border-0 bg-slate-950 text-white shadow-md">
                <CardContent className="space-y-4 p-6">
                  <div className="flex items-center gap-3">
                    <ShoppingBasket className="size-5 text-emerald-300" />
                    <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Final outcome</p>
                  </div>
                  <p className="max-w-5xl text-sm leading-7 text-slate-300">
                    Claude’s research supports a disciplined, peri-urban-first B2B marketplace with Nepali-first onboarding, transparent pricing, escrow-backed trust, and partner-led logistics. The opportunity is real, the funding environment is supportive, and the platform’s success depends primarily on whether farmer onboarding is solved operationally rather than rhetorically.
                  </p>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>

        <motion.section
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.6 }}
        >
          <Card className="mt-6 rounded-[32px] border border-slate-800 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-900/80 px-6 py-8 shadow-2xl">
            <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <div className="space-y-3 text-slate-100">
                <p className="text-xs uppercase tracking-[0.4em] text-emerald-300">Survey pulse</p>
                <h3 className="text-2xl font-semibold text-white">Wholesaler Market Research Survey</h3>
                <p className="max-w-2xl text-sm text-slate-200">
                  Capture wholesaler perspectives to validate the Gemini positioning. The form has 41 guided prompts, selects where answers are expected, and stores submissions locally.
                </p>
                <div className="flex flex-wrap gap-2 text-[11px] uppercase tracking-[0.2em]">
                  <span className="rounded-full bg-white/10 px-3 py-1 text-slate-200">41 prompts</span>
                  <span className="rounded-full bg-white/10 px-3 py-1 text-slate-200">Animated interactions</span>
                  <span className="rounded-full bg-white/10 px-3 py-1 text-slate-200">Device CSV storage</span>
                </div>
              </div>
              <Button
                asChild
                size="lg"
                className="w-full rounded-2xl bg-emerald-400 text-slate-950 transition hover:bg-emerald-300 md:w-auto"
              >
                <Link href="/survey">Open the survey</Link>
              </Button>
            </div>
          </Card>
        </motion.section>
      </main>
    </div>
  );
}

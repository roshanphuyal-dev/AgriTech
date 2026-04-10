import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight, DollarSign, Zap, Users, Globe, TrendingUp, FileText } from "lucide-react";
import { Link } from "wouter";

export default function Funding() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-blue-50 to-white">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-emerald-100">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/">
            <a className="flex items-center gap-2 hover:opacity-80 transition">
              <div className="w-10 h-10 bg-gradient-to-br from-emerald-600 to-teal-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">🌾</span>
              </div>
              <h1 className="text-xl font-bold text-emerald-900">Agri-Market Research Hub</h1>
            </a>
          </Link>
          <nav className="hidden md:flex gap-8 text-sm font-medium text-gray-600">
            <Link href="/">
              <a className="hover:text-emerald-600 transition">Home</a>
            </Link>
            <Link href="/initiatives">
              <a className="hover:text-emerald-600 transition">Initiatives</a>
            </Link>
            <a href="#" className="text-emerald-600">Funding</a>
          </nav>
        </div>
      </header>

      {/* Page Hero */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-cyan-600">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-5xl font-bold text-white mb-6">Funding & Capital Pooling</h2>
          <p className="text-xl text-blue-50 max-w-2xl mx-auto">
            Comprehensive guide to funding sources, grants, and capital strategies for agri-ecommerce platforms in Nepal.
          </p>
        </div>
      </section>

      {/* Overview */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {[
              {
                icon: DollarSign,
                title: "Government Grants",
                description: "Direct funding from Nepal's Ministry of Agriculture and international development partners"
              },
              {
                icon: Globe,
                title: "International Funding",
                description: "Multilateral organizations and bilateral donors supporting agricultural development"
              },
              {
                icon: TrendingUp,
                title: "Impact Investors",
                description: "Private equity and venture capital focused on social and environmental returns"
              }
            ].map((item, idx) => (
              <Card key={idx} className="shadow-lg border-0 hover:shadow-xl transition">
                <CardContent className="p-8 text-center">
                  <item.icon className="w-12 h-12 text-blue-600 mx-auto mb-4" />
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-gray-600 text-sm">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Government Grants */}
      <section className="py-20 bg-gradient-to-r from-green-50 to-emerald-50">
        <div className="container mx-auto px-4">
          <h3 className="text-4xl font-bold text-gray-900 mb-16">Government Grants & Programs</h3>

          <div className="space-y-8">
            {/* REED Startup Grants */}
            <Card className="shadow-lg border-0 overflow-hidden">
              <div className="h-1 bg-gradient-to-r from-green-600 to-emerald-600"></div>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-2xl text-gray-900">REED Project Startup Grants</CardTitle>
                    <CardDescription>Ministry of Agriculture & Livestock Development</CardDescription>
                  </div>
                  <Zap className="w-8 h-8 text-green-600 flex-shrink-0" />
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-3 gap-4">
                  {[
                    { label: "Grant Amount", value: "Up to 50% matching" },
                    { label: "Eligibility", value: "Agri-enterprises" },
                    { label: "Application", value: "Ongoing" }
                  ].map((item, idx) => (
                    <div key={idx} className="bg-green-50 p-4 rounded-lg border border-green-200">
                      <p className="text-sm text-gray-600 mb-1">{item.label}</p>
                      <p className="font-bold text-gray-900">{item.value}</p>
                    </div>
                  ))}
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-3">What's Covered:</h4>
                  <ul className="grid md:grid-cols-2 gap-2">
                    {[
                      "Equipment and technology",
                      "Infrastructure development",
                      "Training and capacity building",
                      "Market linkage activities",
                      "Quality certification",
                      "Cold storage facilities"
                    ].map((item, idx) => (
                      <li key={idx} className="flex gap-2 text-gray-700">
                        <span className="text-green-600">✓</span> {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="bg-blue-50 border border-blue-200 p-4 rounded-lg">
                  <p className="text-sm text-blue-900">
                    <strong>Application Process:</strong> Submit joint profile through local cooperative or municipality. Contact: reed.moald@gmail.com
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Agricultural Modernization Fund */}
            <Card className="shadow-lg border-0 overflow-hidden">
              <div className="h-1 bg-gradient-to-r from-teal-600 to-cyan-600"></div>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-2xl text-gray-900">Prime Minister Agriculture Modernization Project</CardTitle>
                    <CardDescription>Specialized crop zone development funding</CardDescription>
                  </div>
                  <FileText className="w-8 h-8 text-teal-600 flex-shrink-0" />
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-gray-700">
                  Funding for establishing agricultural zones and super zones for high-value crops with integrated value chain support.
                </p>
                <div className="bg-teal-50 p-4 rounded-lg border border-teal-200">
                  <p className="text-sm text-gray-600 mb-2"><strong>Focus Crops:</strong></p>
                  <div className="flex flex-wrap gap-2">
                    {["Large Cardamom", "Ginger", "Turmeric", "Off-Season Vegetables", "Citrus", "Coffee"].map((crop, idx) => (
                      <span key={idx} className="bg-white px-3 py-1 rounded-full text-sm text-teal-700 border border-teal-200">
                        {crop}
                      </span>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* International Funding */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h3 className="text-4xl font-bold text-gray-900 mb-16">International Funding Sources</h3>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                name: "GAFSP (Global Agriculture and Food Security Program)",
                description: "Multilateral partnership providing grants for producer-led agricultural projects",
                amount: "Varies by project",
                focus: "Producer organizations, value chain development",
                contact: "gafspfund.org"
              },
              {
                name: "USAID/Feed the Future",
                description: "U.S. government initiative supporting agricultural development and market linkage",
                amount: "Large grants available",
                focus: "Market access, smallholder farmer support",
                contact: "usaid.gov"
              },
              {
                name: "IFAD (International Fund for Agricultural Development)",
                description: "UN agency providing concessional loans and grants for rural development",
                amount: "$120M+ programs",
                focus: "Small-scale farming, resilience building",
                contact: "ifad.org"
              },
              {
                name: "FAO (Food and Agriculture Organization)",
                description: "UN agency supporting agricultural transformation and food security",
                amount: "Technical assistance + grants",
                focus: "Policy, capacity building, market systems",
                contact: "fao.org"
              }
            ].map((source, idx) => (
              <Card key={idx} className="shadow-lg border-0 overflow-hidden">
                <div className="h-1 bg-gradient-to-r from-blue-600 to-purple-600"></div>
                <CardHeader>
                  <CardTitle className="text-lg text-gray-900">{source.name}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-gray-700 text-sm">{source.description}</p>
                  <div className="space-y-2">
                    <div>
                      <p className="text-xs text-gray-600 font-semibold">Grant Amount</p>
                      <p className="text-sm text-gray-900">{source.amount}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-600 font-semibold">Focus Areas</p>
                      <p className="text-sm text-gray-900">{source.focus}</p>
                    </div>
                    <div className="pt-2 border-t border-gray-200">
                      <a href="#" className="text-blue-600 text-sm font-semibold hover:underline">
                        Visit {source.contact} →
                      </a>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Impact Investors */}
      <section className="py-20 bg-gradient-to-r from-purple-50 to-pink-50">
        <div className="container mx-auto px-4">
          <h3 className="text-4xl font-bold text-gray-900 mb-16">Impact Investors & Private Equity</h3>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                name: "Aadhyanta",
                description: "Nepal-based impact investment fund focusing on financial inclusion and agriculture",
                investment: "Equity & debt financing",
                stage: "Early-stage to growth",
                focus: "Agri-fintech, market linkage"
              },
              {
                name: "Dolma Impact Fund",
                description: "South Asian impact investor supporting social enterprises and sustainable businesses",
                investment: "Equity investment",
                stage: "Growth stage",
                focus: "Rural development, agriculture"
              },
              {
                name: "Acumen Fund",
                description: "Global impact investor with presence in South Asia supporting agricultural innovation",
                investment: "Patient capital",
                stage: "Early to growth",
                focus: "Agricultural technology, market access"
              },
              {
                name: "Local Cooperative Banks",
                description: "Nepal's cooperative banking system providing microfinance and business loans",
                investment: "Loans & credit lines",
                stage: "All stages",
                focus: "Agricultural enterprises"
              }
            ].map((investor, idx) => (
              <Card key={idx} className="shadow-lg border-0">
                <CardHeader>
                  <CardTitle className="text-lg text-gray-900">{investor.name}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-gray-700 text-sm">{investor.description}</p>
                  <div className="space-y-2 text-sm">
                    <div>
                      <p className="text-xs text-gray-600 font-semibold">Investment Type</p>
                      <p className="text-gray-900">{investor.investment}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-600 font-semibold">Stage</p>
                      <p className="text-gray-900">{investor.stage}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-600 font-semibold">Focus</p>
                      <p className="text-gray-900">{investor.focus}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Capital Pooling Strategies */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h3 className="text-4xl font-bold text-gray-900 mb-16">Capital Pooling Strategies</h3>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                title: "Cooperative-Led Financing",
                description: "Leverage farmer cooperatives to pool capital and reduce individual risk",
                advantages: [
                  "Collective bargaining power",
                  "Shared infrastructure costs",
                  "Built-in trust and accountability",
                  "Access to government subsidies"
                ],
                implementation: "Partner with NACCFL and local cooperatives for joint ventures"
              },
              {
                title: "Blended Finance",
                description: "Combine grants, concessional loans, and commercial investment",
                advantages: [
                  "Reduces risk for commercial investors",
                  "Maximizes impact of limited grants",
                  "Attracts diverse funding sources",
                  "Improves financial sustainability"
                ],
                implementation: "Use grants to de-risk equity investments and attract private capital"
              },
              {
                title: "Revenue-Based Financing",
                description: "Repay investors from platform transaction revenues",
                advantages: [
                  "No equity dilution",
                  "Aligned incentives",
                  "Flexible repayment terms",
                  "Scalable model"
                ],
                implementation: "Structure as revenue-sharing agreements with investors"
              },
              {
                title: "Crowdfunding & Community Investment",
                description: "Engage farmers and local investors directly in funding",
                advantages: [
                  "Community ownership",
                  "Direct stakeholder alignment",
                  "Marketing and user acquisition",
                  "Sustainable growth"
                ],
                implementation: "Launch community investment rounds targeting farmer groups and local businesses"
              }
            ].map((strategy, idx) => (
              <Card key={idx} className="shadow-lg border-0 overflow-hidden">
                <div className="h-1 bg-gradient-to-r from-indigo-600 to-blue-600"></div>
                <CardHeader>
                  <CardTitle className="text-lg text-gray-900">{strategy.title}</CardTitle>
                  <CardDescription>{strategy.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h5 className="font-bold text-gray-900 mb-2">Advantages:</h5>
                    <ul className="space-y-1">
                      {strategy.advantages.map((adv, i) => (
                        <li key={i} className="flex gap-2 text-sm text-gray-700">
                          <span className="text-indigo-600">✓</span> {adv}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="bg-indigo-50 p-3 rounded-lg border border-indigo-200">
                    <p className="text-xs text-indigo-900"><strong>Implementation:</strong> {strategy.implementation}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Funding Timeline */}
      <section className="py-20 bg-gradient-to-r from-yellow-50 to-orange-50">
        <div className="container mx-auto px-4">
          <h3 className="text-4xl font-bold text-gray-900 mb-16 text-center">Typical Funding Timeline</h3>

          <div className="max-w-4xl mx-auto">
            <div className="space-y-6">
              {[
                {
                  phase: "Phase 1: Pilot (Months 1-6)",
                  funding: "$50K - $150K",
                  sources: "Bootstrapping, angel investors, small grants",
                  activities: "MVP development, pilot in one district, 100-200 farmers"
                },
                {
                  phase: "Phase 2: Validation (Months 7-12)",
                  funding: "$200K - $500K",
                  sources: "REED grants, impact investors, USAID",
                  activities: "Expand to 2-3 districts, 500-1000 farmers, partnerships"
                },
                {
                  phase: "Phase 3: Scale (Year 2)",
                  funding: "$1M - $3M",
                  sources: "Series A, blended finance, government programs",
                  activities: "Multi-province expansion, 5000+ farmers, full feature set"
                },
                {
                  phase: "Phase 4: Growth (Year 3+)",
                  funding: "$5M+",
                  sources: "Series B, strategic investors, revenue",
                  activities: "National coverage, 50000+ farmers, adjacent services"
                }
              ].map((item, idx) => (
                <div key={idx} className="flex gap-6">
                  <div className="flex flex-col items-center">
                    <div className="w-12 h-12 bg-gradient-to-br from-orange-600 to-yellow-600 rounded-full flex items-center justify-center text-white font-bold">
                      {idx + 1}
                    </div>
                    {idx < 3 && <div className="w-1 h-20 bg-gradient-to-b from-orange-600 to-yellow-600 mt-2"></div>}
                  </div>
                  <Card className="flex-1 shadow-md border-0">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-lg text-gray-900">{item.phase}</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-2">
                      <div>
                        <p className="text-xs text-gray-600 font-semibold">Funding Required</p>
                        <p className="text-gray-900 font-bold">{item.funding}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-600 font-semibold">Funding Sources</p>
                        <p className="text-gray-700 text-sm">{item.sources}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-600 font-semibold">Key Activities</p>
                        <p className="text-gray-700 text-sm">{item.activities}</p>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Application Checklist */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h3 className="text-4xl font-bold text-gray-900 mb-16">Grant Application Checklist</h3>

          <div className="grid md:grid-cols-2 gap-8">
            <Card className="shadow-lg border-0">
              <CardHeader>
                <CardTitle className="text-xl text-gray-900">Required Documents</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {[
                  "Business plan and financial projections",
                  "Team credentials and experience",
                  "Market research and feasibility study",
                  "Letters of support from cooperatives/farmers",
                  "Environmental and social impact assessment",
                  "Detailed budget and cost breakdown",
                  "Implementation timeline",
                  "Risk mitigation strategy"
                ].map((doc, idx) => (
                  <div key={idx} className="flex gap-3">
                    <span className="text-green-600 font-bold">✓</span>
                    <span className="text-gray-700">{doc}</span>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="shadow-lg border-0">
              <CardHeader>
                <CardTitle className="text-xl text-gray-900">Key Success Factors</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {[
                  "Clear problem statement and market validation",
                  "Strong local partnerships and community support",
                  "Experienced team with agri-sector expertise",
                  "Realistic financial projections",
                  "Measurable impact metrics (jobs, income, productivity)",
                  "Sustainability plan beyond grant period",
                  "Alignment with national agricultural policies",
                  "Demonstrated commitment (co-investment or matching funds)"
                ].map((factor, idx) => (
                  <div key={idx} className="flex gap-3">
                    <span className="text-blue-600 font-bold">★</span>
                    <span className="text-gray-700">{factor}</span>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-cyan-600">
        <div className="container mx-auto px-4 text-center">
          <h3 className="text-4xl font-bold text-white mb-6">Start Your Funding Journey</h3>
          <p className="text-xl text-blue-50 mb-8 max-w-2xl mx-auto">
            With the right funding strategy and partnerships, your agri-ecommerce platform can transform Nepal's agricultural market.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100 font-semibold">
              Download Funding Guide
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
              Contact Us
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h4 className="text-white font-bold mb-4">About</h4>
              <p className="text-sm">Deep research on Nepal's agriculture market and agri-ecommerce opportunities.</p>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">Resources</h4>
              <ul className="text-sm space-y-2">
                <li><Link href="/"><a className="hover:text-white transition">Home</a></Link></li>
                <li><Link href="/initiatives"><a className="hover:text-white transition">Initiatives</a></Link></li>
                <li><a href="#" className="hover:text-white transition">Case Studies</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">Research</h4>
              <ul className="text-sm space-y-2">
                <li><a href="#" className="hover:text-white transition">Market Data</a></li>
                <li><a href="#" className="hover:text-white transition">Feasibility</a></li>
                <li><a href="#" className="hover:text-white transition">Roadmap</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">Contact</h4>
              <p className="text-sm">For inquiries about this research or agri-ecommerce projects in Nepal.</p>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-sm">
            <p>&copy; 2026 Nepal Agri-Market Research Hub. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

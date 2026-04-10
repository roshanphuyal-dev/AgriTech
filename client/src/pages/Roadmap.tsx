import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight, CheckCircle, Target, Users, Zap, TrendingUp, MapPin } from "lucide-react";
import { Link } from "wouter";

export default function Roadmap() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-purple-50 to-white">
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
            <Link href="/funding">
              <a className="hover:text-emerald-600 transition">Funding</a>
            </Link>
          </nav>
        </div>
      </header>

      {/* Page Hero */}
      <section className="py-20 bg-gradient-to-r from-purple-600 to-pink-600">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-5xl font-bold text-white mb-6">Implementation Roadmap</h2>
          <p className="text-xl text-purple-50 max-w-2xl mx-auto">
            Strategic pathway to launch and scale an agri-ecommerce platform connecting farmers with wholesalers in Nepal.
          </p>
        </div>
      </section>

      {/* Phase Overview */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h3 className="text-4xl font-bold text-gray-900 mb-16 text-center">4-Phase Implementation Strategy</h3>

          <div className="grid md:grid-cols-4 gap-4 mb-16">
            {[
              { phase: "Phase 1", title: "Pilot", duration: "6 months", color: "from-blue-500 to-cyan-500" },
              { phase: "Phase 2", title: "Validation", duration: "6 months", color: "from-green-500 to-emerald-500" },
              { phase: "Phase 3", title: "Scale", duration: "12 months", color: "from-orange-500 to-red-500" },
              { phase: "Phase 4", title: "Growth", duration: "Ongoing", color: "from-purple-500 to-pink-500" }
            ].map((item, idx) => (
              <Card key={idx} className="shadow-lg border-0 overflow-hidden">
                <div className={`h-2 bg-gradient-to-r ${item.color}`}></div>
                <CardContent className="p-6 text-center">
                  <p className="text-sm text-gray-600 mb-1">{item.phase}</p>
                  <h4 className="text-2xl font-bold text-gray-900 mb-2">{item.title}</h4>
                  <p className="text-sm text-gray-600">{item.duration}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Phases */}
      <section className="py-20 bg-gradient-to-r from-blue-50 to-cyan-50">
        <div className="container mx-auto px-4">
          <h3 className="text-4xl font-bold text-gray-900 mb-16">Detailed Phase Breakdown</h3>

          <div className="space-y-12">
            {/* Phase 1 */}
            <div className="relative">
              <Card className="shadow-lg border-0 overflow-hidden">
                <div className="h-1 bg-gradient-to-r from-blue-600 to-cyan-600"></div>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="inline-block bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-semibold mb-2">
                        Phase 1
                      </div>
                      <CardTitle className="text-3xl text-gray-900">Pilot Launch</CardTitle>
                      <CardDescription className="text-base">Months 1-6 | Budget: $50K-$150K</CardDescription>
                    </div>
                    <Target className="w-10 h-10 text-blue-600 flex-shrink-0" />
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid md:grid-cols-3 gap-4">
                    {[
                      { label: "Target Region", value: "1 District (Madhesh/Bagmati)" },
                      { label: "Farmers", value: "100-200" },
                      { label: "Crops", value: "2-3 high-value" }
                    ].map((item, idx) => (
                      <div key={idx} className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                        <p className="text-sm text-gray-600 mb-1">{item.label}</p>
                        <p className="font-bold text-gray-900">{item.value}</p>
                      </div>
                    ))}
                  </div>

                  <div>
                    <h5 className="font-bold text-gray-900 mb-3">Key Milestones:</h5>
                    <ul className="space-y-2">
                      {[
                        "MVP platform development (web + mobile)",
                        "Partnership with 1-2 local cooperatives",
                        "Onboard 50-100 farmers",
                        "Secure 10-20 wholesale buyers",
                        "Complete 50+ successful transactions",
                        "Collect user feedback and iterate"
                      ].map((milestone, idx) => (
                        <li key={idx} className="flex gap-3">
                          <CheckCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                          <span className="text-gray-700">{milestone}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-blue-100 border border-blue-300 p-4 rounded-lg">
                    <p className="text-sm text-blue-900">
                      <strong>Success Metrics:</strong> 50+ transactions, 80%+ user satisfaction, 20%+ transaction growth MoM
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Phase 2 */}
            <div className="relative">
              <Card className="shadow-lg border-0 overflow-hidden">
                <div className="h-1 bg-gradient-to-r from-green-600 to-emerald-600"></div>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="inline-block bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-semibold mb-2">
                        Phase 2
                      </div>
                      <CardTitle className="text-3xl text-gray-900">Validation & Expansion</CardTitle>
                      <CardDescription className="text-base">Months 7-12 | Budget: $200K-$500K</CardDescription>
                    </div>
                    <Users className="w-10 h-10 text-green-600 flex-shrink-0" />
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid md:grid-cols-3 gap-4">
                    {[
                      { label: "Target Regions", value: "2-3 Districts" },
                      { label: "Farmers", value: "500-1,000" },
                      { label: "Buyers", value: "50-100" }
                    ].map((item, idx) => (
                      <div key={idx} className="bg-green-50 p-4 rounded-lg border border-green-200">
                        <p className="text-sm text-gray-600 mb-1">{item.label}</p>
                        <p className="font-bold text-gray-900">{item.value}</p>
                      </div>
                    ))}
                  </div>

                  <div>
                    <h5 className="font-bold text-gray-900 mb-3">Key Milestones:</h5>
                    <ul className="space-y-2">
                      {[
                        "Expand to 2-3 new districts",
                        "Establish partnerships with 5-10 cooperatives",
                        "Launch quality certification system",
                        "Integrate digital payment gateways (eSewa, Khalti)",
                        "Implement price tracking and market analytics",
                        "Secure REED Project grant or impact investor funding"
                      ].map((milestone, idx) => (
                        <li key={idx} className="flex gap-3">
                          <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                          <span className="text-gray-700">{milestone}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-green-100 border border-green-300 p-4 rounded-lg">
                    <p className="text-sm text-green-900">
                      <strong>Success Metrics:</strong> 5,000+ transactions, $500K+ GMV, 50%+ farmer retention, 30+ media mentions
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Phase 3 */}
            <div className="relative">
              <Card className="shadow-lg border-0 overflow-hidden">
                <div className="h-1 bg-gradient-to-r from-orange-600 to-red-600"></div>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="inline-block bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-sm font-semibold mb-2">
                        Phase 3
                      </div>
                      <CardTitle className="text-3xl text-gray-900">Multi-Province Scale</CardTitle>
                      <CardDescription className="text-base">Year 2 | Budget: $1M-$3M</CardDescription>
                    </div>
                    <TrendingUp className="w-10 h-10 text-orange-600 flex-shrink-0" />
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid md:grid-cols-3 gap-4">
                    {[
                      { label: "Target Regions", value: "4-5 Provinces" },
                      { label: "Farmers", value: "5,000+" },
                      { label: "Buyers", value: "200-300" }
                    ].map((item, idx) => (
                      <div key={idx} className="bg-orange-50 p-4 rounded-lg border border-orange-200">
                        <p className="text-sm text-gray-600 mb-1">{item.label}</p>
                        <p className="font-bold text-gray-900">{item.value}</p>
                      </div>
                    ))}
                  </div>

                  <div>
                    <h5 className="font-bold text-gray-900 mb-3">Key Milestones:</h5>
                    <ul className="space-y-2">
                      {[
                        "Expand to 4-5 provinces across Nepal",
                        "Establish regional hubs and logistics partnerships",
                        "Launch fintech features (micro-loans, credit scoring)",
                        "Implement cold chain and quality assurance",
                        "Add 5-10 new crop categories",
                        "Secure Series A funding ($1M-$3M)",
                        "Launch B2B marketplace features"
                      ].map((milestone, idx) => (
                        <li key={idx} className="flex gap-3">
                          <CheckCircle className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                          <span className="text-gray-700">{milestone}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-orange-100 border border-orange-300 p-4 rounded-lg">
                    <p className="text-sm text-orange-900">
                      <strong>Success Metrics:</strong> $5M+ GMV, 5,000+ farmers, 1,000+ buyers, 50%+ repeat transaction rate
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Phase 4 */}
            <div className="relative">
              <Card className="shadow-lg border-0 overflow-hidden">
                <div className="h-1 bg-gradient-to-r from-purple-600 to-pink-600"></div>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="inline-block bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm font-semibold mb-2">
                        Phase 4
                      </div>
                      <CardTitle className="text-3xl text-gray-900">National Growth & Adjacent Services</CardTitle>
                      <CardDescription className="text-base">Year 3+ | Budget: $5M+</CardDescription>
                    </div>
                    <Zap className="w-10 h-10 text-purple-600 flex-shrink-0" />
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid md:grid-cols-3 gap-4">
                    {[
                      { label: "Coverage", value: "National" },
                      { label: "Farmers", value: "50,000+" },
                      { label: "Buyers", value: "1,000+" }
                    ].map((item, idx) => (
                      <div key={idx} className="bg-purple-50 p-4 rounded-lg border border-purple-200">
                        <p className="text-sm text-gray-600 mb-1">{item.label}</p>
                        <p className="font-bold text-gray-900">{item.value}</p>
                      </div>
                    ))}
                  </div>

                  <div>
                    <h5 className="font-bold text-gray-900 mb-3">Key Milestones:</h5>
                    <ul className="space-y-2">
                      {[
                        "Achieve nationwide coverage across all 7 provinces",
                        "Launch adjacent services (insurance, weather forecasting)",
                        "Integrate with government agricultural programs",
                        "Expand to export markets (India, Southeast Asia)",
                        "Build data analytics and AI-driven recommendations",
                        "Secure Series B funding ($5M+)",
                        "Achieve profitability and positive unit economics"
                      ].map((milestone, idx) => (
                        <li key={idx} className="flex gap-3">
                          <CheckCircle className="w-5 h-5 text-purple-600 flex-shrink-0 mt-0.5" />
                          <span className="text-gray-700">{milestone}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-purple-100 border border-purple-300 p-4 rounded-lg">
                    <p className="text-sm text-purple-900">
                      <strong>Success Metrics:</strong> $50M+ GMV, 50,000+ farmers, 5,000+ buyers, 60%+ repeat rate, profitability
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Geographic Expansion */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h3 className="text-4xl font-bold text-gray-900 mb-16">Geographic Expansion Strategy</h3>

          <div className="grid md:grid-cols-2 gap-8">
            <Card className="shadow-lg border-0">
              <CardHeader>
                <CardTitle className="text-2xl text-gray-900">Phase 1-2: Pilot Districts</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  {[
                    { district: "Dhanusha (Madhesh)", reason: "High vegetable production, proximity to Kathmandu market" },
                    { district: "Kathmandu (Bagmati)", reason: "Major market hub, high buyer concentration" },
                    { district: "Kavre (Bagmati)", reason: "High-value crop production, good connectivity" }
                  ].map((item, idx) => (
                    <div key={idx} className="border-l-4 border-l-blue-500 pl-4">
                      <p className="font-bold text-gray-900">{item.district}</p>
                      <p className="text-sm text-gray-600">{item.reason}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-lg border-0">
              <CardHeader>
                <CardTitle className="text-2xl text-gray-900">Phase 3: Multi-Province Expansion</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  {[
                    { province: "Madhesh Province", focus: "Vegetables, spices, fruits" },
                    { province: "Bagmati Province", focus: "High-value crops, organic produce" },
                    { province: "Gandaki Province", focus: "Large cardamom, ginger, fruits" },
                    { province: "Sudurpashchim Province", focus: "Citrus, spices, livestock" }
                  ].map((item, idx) => (
                    <div key={idx} className="border-l-4 border-l-green-500 pl-4">
                      <p className="font-bold text-gray-900">{item.province}</p>
                      <p className="text-sm text-gray-600">Focus: {item.focus}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Key Success Factors */}
      <section className="py-20 bg-gradient-to-r from-green-50 to-emerald-50">
        <div className="container mx-auto px-4">
          <h3 className="text-4xl font-bold text-gray-900 mb-16">Critical Success Factors</h3>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                title: "Cooperative Partnerships",
                items: [
                  "Establish strong relationships with local cooperatives",
                  "Ensure farmer buy-in and participation",
                  "Provide training and capacity building",
                  "Create revenue-sharing models"
                ]
              },
              {
                title: "Market Linkage",
                items: [
                  "Secure buyer commitments and contracts",
                  "Ensure fair pricing and market guarantees",
                  "Build trust through transparent transactions",
                  "Expand buyer base gradually"
                ]
              },
              {
                title: "Technology & Operations",
                items: [
                  "Develop user-friendly mobile app",
                  "Ensure reliable payment systems",
                  "Build logistics and supply chain",
                  "Implement quality control systems"
                ]
              },
              {
                title: "Funding & Sustainability",
                items: [
                  "Secure government grants and subsidies",
                  "Attract impact investors",
                  "Build sustainable revenue model",
                  "Achieve profitability by Year 3"
                ]
              }
            ].map((factor, idx) => (
              <Card key={idx} className="shadow-lg border-0">
                <CardHeader>
                  <CardTitle className="text-lg text-gray-900">{factor.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {factor.items.map((item, i) => (
                      <li key={i} className="flex gap-2">
                        <span className="text-green-600 font-bold">✓</span>
                        <span className="text-gray-700 text-sm">{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Risk Mitigation */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h3 className="text-4xl font-bold text-gray-900 mb-16">Risk Mitigation Strategy</h3>

          <div className="space-y-6">
            {[
              {
                risk: "Low farmer adoption",
                mitigation: "Start with lead farmers, provide training, offer incentives, use cooperative channels"
              },
              {
                risk: "Buyer hesitation",
                mitigation: "Ensure quality standards, provide market guarantees, build track record with pilot"
              },
              {
                risk: "Logistics challenges",
                mitigation: "Partner with existing logistics providers, start with non-perishables, invest in cold chain"
              },
              {
                risk: "Payment system failures",
                mitigation: "Integrate multiple payment gateways, have cash-on-delivery option, build redundancy"
              },
              {
                risk: "Funding shortfall",
                mitigation: "Diversify funding sources, bootstrap initially, apply for government grants early"
              },
              {
                risk: "Competition",
                mitigation: "Focus on underserved regions, build strong community relationships, differentiate with services"
              }
            ].map((item, idx) => (
              <Card key={idx} className="shadow-lg border-0 border-l-4 border-l-red-500">
                <CardContent className="p-6">
                  <div className="flex gap-4">
                    <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <span className="text-lg">⚠️</span>
                    </div>
                    <div>
                      <h5 className="font-bold text-gray-900 mb-2">{item.risk}</h5>
                      <p className="text-gray-700 text-sm">{item.mitigation}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-purple-600 to-pink-600">
        <div className="container mx-auto px-4 text-center">
          <h3 className="text-4xl font-bold text-white mb-6">Ready to Build This Platform?</h3>
          <p className="text-xl text-purple-50 mb-8 max-w-2xl mx-auto">
            Use this roadmap as your strategic guide. Start with the pilot phase and scale based on learnings and market feedback.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/funding">
              <a>
                <Button size="lg" className="bg-white text-purple-600 hover:bg-gray-100 font-semibold">
                  Explore Funding <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </a>
            </Link>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
              Download Roadmap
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
                <li><Link href="/funding"><a className="hover:text-white transition">Funding</a></Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">Research</h4>
              <ul className="text-sm space-y-2">
                <li><a href="#" className="hover:text-white transition">Market Data</a></li>
                <li><a href="#" className="hover:text-white transition">Case Studies</a></li>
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

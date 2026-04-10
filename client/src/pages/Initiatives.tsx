import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight, CheckCircle, TrendingUp, Users, Award, Target } from "lucide-react";
import { Link } from "wouter";

export default function Initiatives() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-emerald-50 to-white">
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
            <a href="#" className="text-emerald-600">Initiatives</a>
            <Link href="/funding">
              <a className="hover:text-emerald-600 transition">Funding</a>
            </Link>
          </nav>
        </div>
      </header>

      {/* Page Hero */}
      <section className="py-20 bg-gradient-to-r from-emerald-600 to-teal-600">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-5xl font-bold text-white mb-6">Government & Private Initiatives</h2>
          <p className="text-xl text-emerald-50 max-w-2xl mx-auto">
            Transforming Nepal's agriculture sector through strategic programs, partnerships, and technology-driven solutions.
          </p>
        </div>
      </section>

      {/* Government Initiatives */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="mb-16">
            <h3 className="text-4xl font-bold text-gray-900 mb-4">Government Programs</h3>
            <p className="text-lg text-gray-600">National-level strategies and initiatives</p>
          </div>

          <div className="space-y-8">
            {/* ADS */}
            <Card className="shadow-lg border-0 overflow-hidden">
              <div className="h-1 bg-gradient-to-r from-emerald-600 to-teal-600"></div>
              <CardHeader className="pb-4">
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-2xl text-gray-900 mb-2">
                      Agriculture Development Strategy (ADS)
                    </CardTitle>
                    <CardDescription className="text-base">2015-2035 National Roadmap</CardDescription>
                  </div>
                  <Award className="w-8 h-8 text-emerald-600 flex-shrink-0" />
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-4 gap-4">
                  {[
                    { label: "Duration", value: "20 Years" },
                    { label: "Focus Areas", value: "4 Pillars" },
                    { label: "Target", value: "Transformation" },
                    { label: "Status", value: "Ongoing" }
                  ].map((item, idx) => (
                    <div key={idx} className="bg-emerald-50 p-4 rounded-lg">
                      <p className="text-sm text-gray-600 mb-1">{item.label}</p>
                      <p className="font-bold text-gray-900">{item.value}</p>
                    </div>
                  ))}
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-3">Four Pillars:</h4>
                  <ul className="space-y-2">
                    {[
                      "Governance: Strengthening institutional capacity and policy frameworks",
                      "Productivity: Increasing agricultural output through technology and training",
                      "Profitable Commercialization: Enabling market-oriented farming",
                      "Competitiveness: Building value chains and export capabilities"
                    ].map((pillar, idx) => (
                      <li key={idx} className="flex gap-3">
                        <CheckCircle className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700">{pillar}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>

            {/* REED Project */}
            <Card className="shadow-lg border-0 overflow-hidden">
              <div className="h-1 bg-gradient-to-r from-blue-600 to-cyan-600"></div>
              <CardHeader className="pb-4">
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-2xl text-gray-900 mb-2">
                      REED Project (Rural Enterprise and Economic Development)
                    </CardTitle>
                    <CardDescription className="text-base">World Bank-Supported Initiative</CardDescription>
                  </div>
                  <TrendingUp className="w-8 h-8 text-blue-600 flex-shrink-0" />
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-4 gap-4">
                  {[
                    { label: "Capital Mobilized", value: "$12.5M+" },
                    { label: "Jobs Created", value: "12,000+" },
                    { label: "Farmers Benefited", value: "8,700+" },
                    { label: "Service Centers", value: "74" }
                  ].map((stat, idx) => (
                    <div key={idx} className="bg-blue-50 p-4 rounded-lg">
                      <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
                      <p className="font-bold text-gray-900 text-lg">{stat.value}</p>
                    </div>
                  ))}
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-3">Key Successes:</h4>
                  <ul className="space-y-2">
                    {[
                      "Established 74 Municipal Agricultural Livestock Service Centers (MALSCs)",
                      "Created 300+ productive partnerships between farmers and buyers",
                      "108 partnerships led by women farmers",
                      "Farmers doubled initial investments with 100% profit margins",
                      "Strong market guarantees ensuring fair prices"
                    ].map((success, idx) => (
                      <li key={idx} className="flex gap-3">
                        <CheckCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700">{success}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="bg-yellow-50 border border-yellow-200 p-4 rounded-lg">
                  <h5 className="font-bold text-gray-900 mb-2">Challenge:</h5>
                  <p className="text-gray-700">50% upfront investment requirement can be a barrier for the poorest farmers. Solution: Phased approach and targeted subsidies for marginalized groups.</p>
                </div>
              </CardContent>
            </Card>

            {/* PMAMP */}
            <Card className="shadow-lg border-0 overflow-hidden">
              <div className="h-1 bg-gradient-to-r from-purple-600 to-pink-600"></div>
              <CardHeader className="pb-4">
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-2xl text-gray-900 mb-2">
                      Prime Minister Agriculture Modernization Project (PMAMP)
                    </CardTitle>
                    <CardDescription className="text-base">Specialized Crop Zone Development</CardDescription>
                  </div>
                  <Target className="w-8 h-8 text-purple-600 flex-shrink-0" />
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h4 className="font-bold text-gray-900 mb-3">Objective:</h4>
                  <p className="text-gray-700 mb-4">Create specialized "zones" and "super zones" for high-value crops to improve productivity and market linkage.</p>
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-3">Focus Crops:</h4>
                  <div className="grid md:grid-cols-3 gap-4">
                    {["Large Cardamom", "Ginger", "Turmeric", "Off-Season Vegetables", "Citrus", "Coffee"].map((crop, idx) => (
                      <div key={idx} className="bg-purple-50 p-3 rounded-lg text-center">
                        <p className="text-gray-900 font-semibold">{crop}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Private Sector */}
      <section className="py-20 bg-gradient-to-r from-teal-50 to-cyan-50">
        <div className="container mx-auto px-4">
          <div className="mb-16">
            <h3 className="text-4xl font-bold text-gray-900 mb-4">Private Sector & AgriTech</h3>
            <p className="text-lg text-gray-600">Innovation-driven solutions and market linkage platforms</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Kheti */}
            <Card className="shadow-lg border-0 overflow-hidden">
              <div className="h-1 bg-gradient-to-r from-green-600 to-emerald-600"></div>
              <CardHeader>
                <CardTitle className="text-2xl text-gray-900">Kheti App</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="bg-green-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-600 mb-1">Investment Status</p>
                  <p className="font-bold text-gray-900 text-lg">2 Cr NPR Secured</p>
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-3">Services Offered:</h4>
                  <ul className="space-y-2">
                    {[
                      "Agricultural inputs (seeds, fertilizers)",
                      "Financing solutions for farmers",
                      "Direct market linkage with buyers",
                      "Price tracking and market information",
                      "Quality certification"
                    ].map((service, idx) => (
                      <li key={idx} className="flex gap-2">
                        <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-1" />
                        <span className="text-gray-700 text-sm">{service}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="bg-green-100 border border-green-300 p-3 rounded-lg text-sm text-green-800">
                  <strong>Impact:</strong> Scaling operations to reach more farmers across Nepal
                </div>
              </CardContent>
            </Card>

            {/* Krishi Guru */}
            <Card className="shadow-lg border-0 overflow-hidden">
              <div className="h-1 bg-gradient-to-r from-orange-600 to-red-600"></div>
              <CardHeader>
                <CardTitle className="text-2xl text-gray-900">Krishi Guru</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="bg-orange-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-600 mb-1">Platform Status</p>
                  <p className="font-bold text-gray-900 text-lg">Active Deployment</p>
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-3">Key Features:</h4>
                  <ul className="space-y-2">
                    {[
                      "Real-time weather forecasts",
                      "Market price tracking",
                      "Crop-specific expert advice",
                      "Pest and disease management",
                      "Fertilizer calculation tools",
                      "Offline functionality"
                    ].map((feature, idx) => (
                      <li key={idx} className="flex gap-2">
                        <CheckCircle className="w-4 h-4 text-orange-600 flex-shrink-0 mt-1" />
                        <span className="text-gray-700 text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="bg-orange-100 border border-orange-300 p-3 rounded-lg text-sm text-orange-800">
                  <strong>Impact:</strong> Empowering farmers with information for better decision-making
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Cooperative Networks */}
          <div className="mt-8">
            <Card className="shadow-lg border-0 overflow-hidden">
              <div className="h-1 bg-gradient-to-r from-indigo-600 to-blue-600"></div>
              <CardHeader>
                <CardTitle className="text-2xl text-gray-900">Cooperative Networks & Associations</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-gray-700">
                  Nepal's agricultural cooperative system (NACCFL - Nepal Agriculture Central Cooperative Federation Limited) comprises over 1,300 agricultural cooperatives strengthening farmer groups for collective market access.
                </p>
                <div className="grid md:grid-cols-3 gap-4">
                  {[
                    { label: "Cooperatives", value: "1,300+" },
                    { label: "Members", value: "Millions" },
                    { label: "Status", value: "Expanding" }
                  ].map((item, idx) => (
                    <div key={idx} className="bg-indigo-50 p-4 rounded-lg text-center">
                      <p className="text-sm text-gray-600 mb-1">{item.label}</p>
                      <p className="font-bold text-gray-900 text-lg">{item.value}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Challenges & Lessons */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h3 className="text-4xl font-bold text-gray-900 mb-16 text-center">Challenges & Lessons Learned</h3>

          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h4 className="text-2xl font-bold text-gray-900 mb-6">Common Challenges</h4>
              <div className="space-y-4">
                {[
                  {
                    title: "High Customer Acquisition Cost",
                    description: "Reaching farmers in remote areas requires significant investment in ground presence and training."
                  },
                  {
                    title: "Trust Building",
                    description: "Farmers are often hesitant to switch from traditional relationships with local traders."
                  },
                  {
                    title: "Logistics in Difficult Terrain",
                    description: "Poor road connectivity in hilly regions increases operational costs and delivery times."
                  },
                  {
                    title: "Digital Literacy Gap",
                    description: "Older farmers struggle with app interfaces; requires human-in-the-loop support."
                  }
                ].map((challenge, idx) => (
                  <Card key={idx} className="border-l-4 border-l-red-500 shadow-md">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-base text-gray-900">{challenge.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-gray-600">{challenge.description}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-2xl font-bold text-gray-900 mb-6">Success Factors</h4>
              <div className="space-y-4">
                {[
                  {
                    title: "Cooperative-Led Approach",
                    description: "Working through cooperatives ensures volume, quality, and collective bargaining power."
                  },
                  {
                    title: "Market Guarantees",
                    description: "Buyers committing to fair prices and steady demand motivates farmer participation."
                  },
                  {
                    title: "Technical Support",
                    description: "Training and expert guidance on modern farming techniques increases productivity."
                  },
                  {
                    title: "Financial Incentives",
                    description: "Matching grants and subsidies reduce risk and encourage adoption of new technologies."
                  }
                ].map((success, idx) => (
                  <Card key={idx} className="border-l-4 border-l-green-500 shadow-md">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-base text-gray-900">{success.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-gray-600">{success.description}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-emerald-600 to-teal-600">
        <div className="container mx-auto px-4 text-center">
          <h3 className="text-4xl font-bold text-white mb-6">Ready to Build the Next Initiative?</h3>
          <p className="text-xl text-emerald-50 mb-8 max-w-2xl mx-auto">
            Learn about funding opportunities and how to launch your agri-ecommerce platform.
          </p>
          <Link href="/funding">
            <a>
              <Button size="lg" className="bg-white text-emerald-600 hover:bg-gray-100 font-semibold">
                Explore Funding Options <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </a>
          </Link>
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
                <li><a href="#" className="hover:text-white transition">Case Studies</a></li>
                <li><Link href="/funding"><a className="hover:text-white transition">Funding Guide</a></Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">Research</h4>
              <ul className="text-sm space-y-2">
                <li><a href="#" className="hover:text-white transition">Initiatives</a></li>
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

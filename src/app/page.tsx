import type React from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import {
  BarChart3,
  CheckCircle2,
  Layout,
  Share2,
  ShieldCheck,
  Zap,
  PenTool,
  PieChart,
  Star,
  Users,
  TrendingUp,
  Calendar,
  Package,
  GraduationCap,
  Twitter,
  Linkedin,
  Github,
  Check,
} from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"

export default function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center gap-2 font-bold text-xl text-[#00a368]">
            <Layout className="h-6 w-6" />
            <span>Super Survey</span>
          </div>
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
            <Link href="#features" className="hover:text-[#00a368] transition-colors">
              Features
            </Link>
            <Link href="#how-it-works" className="hover:text-[#00a368] transition-colors">
              How it Works
            </Link>
            <Link href="#pricing" className="hover:text-[#00a368] transition-colors">
              Pricing
            </Link>
            <Link href="#testimonials" className="hover:text-[#00a368] transition-colors">
              Testimonials
            </Link>
          </nav>
          <div className="flex items-center gap-4">
            <Link href="/login">
              <Button variant="ghost" className="hidden sm:inline-flex">
                Sign In
              </Button>
            </Link>
            <Link href="/register">
              <Button className="bg-[#00a368] hover:bg-[#008c59]">Get Started</Button>
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="container py-24 md:py-32">
          <div className="flex flex-col items-center text-center space-y-8">
            <Badge
              variant="secondary"
              className="px-4 py-2 text-sm bg-[#00a368]/10 text-[#00a368] hover:bg-[#00a368]/20 border-none"
            >
              ✨ The Modern Survey Platform
            </Badge>
            <h1 className="text-balance font-bold tracking-tight text-slate-900 max-w-4xl">
              Create Powerful Surveys <br />
              <span className="text-[#00a368]">Without The Complexity</span>
            </h1>
            <p className="text-xl text-slate-600 max-w-2xl text-balance">
              Design beautiful surveys, collect responses, and analyze data with our modern, intuitive platform. Better
              than Google Forms, simpler than the rest.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4 w-full sm:w-auto">
              <Link href="/register" className="w-full sm:w-auto">
                <Button size="lg" className="w-full sm:w-auto text-lg px-8 h-12 bg-[#00a368] hover:bg-[#008c59]">
                  Start for Free
                </Button>
              </Link>
              <Link href="/login" className="w-full sm:w-auto">
                <Button size="lg" variant="outline" className="w-full sm:w-auto text-lg px-8 h-12 bg-transparent">
                  View Demo
                </Button>
              </Link>
            </div>
            <p className="text-sm text-slate-500 pt-2">
              No credit card required · Free plan available · Cancel anytime
            </p>
          </div>
        </section>

        {/* Stats Section */}
        <section className="border-y bg-slate-50/50">
          <div className="container py-12">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div className="space-y-2">
                <div className="text-3xl md:text-4xl font-bold text-[#00a368]">10k+</div>
                <div className="text-sm font-medium text-slate-600">Surveys Created</div>
              </div>
              <div className="space-y-2">
                <div className="text-3xl md:text-4xl font-bold text-[#00a368]">1M+</div>
                <div className="text-sm font-medium text-slate-600">Responses Collected</div>
              </div>
              <div className="space-y-2">
                <div className="text-3xl md:text-4xl font-bold text-[#00a368]">95%</div>
                <div className="text-sm font-medium text-slate-600">Customer Satisfaction</div>
              </div>
              <div className="space-y-2">
                <div className="text-3xl md:text-4xl font-bold text-[#00a368]">50+</div>
                <div className="text-sm font-medium text-slate-600">Integrations</div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <section id="features" className="section bg-white">
          <div className="container">
            <div className="text-center mb-16 space-y-4">
              <h2 className="text-slate-900">Everything You Need</h2>
              <p className="text-xl text-slate-600 max-w-2xl mx-auto text-balance">
                From simple polls to complex market research, Super Survey has the tools to help you gather the insights
                you need.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <FeatureCard
                icon={<Layout className="h-10 w-10 text-[#00a368]" />}
                title="6+ Question Types"
                description="Single-choice, multi-choice, text, rating, matrix, and NPS questions supported out of the box."
              />
              <FeatureCard
                icon={<Zap className="h-10 w-10 text-[#00a368]" />}
                title="Smart Logic & Flow"
                description="Create dynamic paths with skip logic based on respondent answers for better data quality."
              />
              <FeatureCard
                icon={<BarChart3 className="h-10 w-10 text-[#00a368]" />}
                title="Real-time Analytics"
                description="Visualize results instantly with auto-generated charts, cross-tabulation, and export options."
              />
              <FeatureCard
                icon={<Share2 className="h-10 w-10 text-[#00a368]" />}
                title="Easy Distribution"
                description="Share via secure links, email invitations, QR codes, or embed directly on your website."
              />
              <FeatureCard
                icon={<ShieldCheck className="h-10 w-10 text-[#00a368]" />}
                title="Secure & Private"
                description="Enterprise-grade security with HTTPS/TLS encryption and anonymous response options."
              />
              <FeatureCard
                icon={<CheckCircle2 className="h-10 w-10 text-[#00a368]" />}
                title="Mobile First"
                description="Surveys look great and work perfectly on any device, ensuring higher response rates."
              />
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section id="how-it-works" className="section bg-slate-50">
          <div className="container">
            <div className="text-center mb-16 space-y-4">
              <h2 className="text-slate-900">How It Works</h2>
              <p className="text-xl text-slate-600 max-w-2xl mx-auto">
                Get started in minutes with our simple three-step process.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-12 relative">
              {/* Connecting Line (Desktop) */}
              <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-0.5 bg-slate-200 -z-10" />

              <div className="flex flex-col items-center text-center space-y-6">
                <div className="w-24 h-24 rounded-full bg-white border-4 border-[#00a368]/10 flex items-center justify-center shadow-sm">
                  <PenTool className="h-10 w-10 text-[#00a368]" />
                </div>
                <div className="space-y-2">
                  <div className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#00a368] text-white font-bold text-sm mb-2">
                    1
                  </div>
                  <h3 className="text-xl font-bold">Create</h3>
                  <p className="text-slate-600">Design your survey with our intuitive drag-and-drop builder.</p>
                </div>
              </div>

              <div className="flex flex-col items-center text-center space-y-6">
                <div className="w-24 h-24 rounded-full bg-white border-4 border-[#00a368]/10 flex items-center justify-center shadow-sm">
                  <Share2 className="h-10 w-10 text-[#00a368]" />
                </div>
                <div className="space-y-2">
                  <div className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#00a368] text-white font-bold text-sm mb-2">
                    2
                  </div>
                  <h3 className="text-xl font-bold">Share</h3>
                  <p className="text-slate-600">Distribute via secure link, email invitation, or website embed.</p>
                </div>
              </div>

              <div className="flex flex-col items-center text-center space-y-6">
                <div className="w-24 h-24 rounded-full bg-white border-4 border-[#00a368]/10 flex items-center justify-center shadow-sm">
                  <PieChart className="h-10 w-10 text-[#00a368]" />
                </div>
                <div className="space-y-2">
                  <div className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#00a368] text-white font-bold text-sm mb-2">
                    3
                  </div>
                  <h3 className="text-xl font-bold">Analyze</h3>
                  <p className="text-slate-600">Get instant insights with real-time analytics and charts.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Use Cases */}
        <section className="section bg-white">
          <div className="container">
            <div className="text-center mb-16 space-y-4">
              <h2 className="text-slate-900">Built for Every Use Case</h2>
              <p className="text-xl text-slate-600 max-w-2xl mx-auto">
                Whether you're a startup, enterprise, or researcher, we have you covered.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              <UseCaseCard
                icon={<Star className="h-6 w-6 text-[#00a368]" />}
                title="Customer Feedback"
                description="Measure satisfaction (CSAT), Net Promoter Score (NPS), and gather product feedback."
              />
              <UseCaseCard
                icon={<Users className="h-6 w-6 text-[#00a368]" />}
                title="Employee Engagement"
                description="Run pulse surveys, 360 reviews, and measure company culture and satisfaction."
              />
              <UseCaseCard
                icon={<TrendingUp className="h-6 w-6 text-[#00a368]" />}
                title="Market Research"
                description="Validate ideas, understand market trends, and analyze consumer behavior."
              />
              <UseCaseCard
                icon={<Calendar className="h-6 w-6 text-[#00a368]" />}
                title="Event Registration"
                description="Manage RSVPs, collect attendee preferences, and gather post-event feedback."
              />
              <UseCaseCard
                icon={<Package className="h-6 w-6 text-[#00a368]" />}
                title="Product Research"
                description="Test new features, pricing models, and usability with targeted user groups."
              />
              <UseCaseCard
                icon={<GraduationCap className="h-6 w-6 text-[#00a368]" />}
                title="Academic Research"
                description="Collect data for thesis projects, studies, and educational assessments."
              />
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section id="testimonials" className="section bg-slate-50">
          <div className="container">
            <div className="text-center mb-16 space-y-4">
              <h2 className="text-slate-900">Loved by Teams Everywhere</h2>
              <p className="text-xl text-slate-600 max-w-2xl mx-auto">
                See what our customers have to say about Super Survey.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <TestimonialCard
                quote="Super Survey has completely transformed how we gather customer feedback. The analytics are incredible."
                author="Sarah Johnson"
                role="Product Manager"
                company="TechFlow"
                avatar="SJ"
              />
              <TestimonialCard
                quote="The best survey tool we've used. It's intuitive, powerful, and the support team is amazing."
                author="Michael Chen"
                role="HR Director"
                company="GlobalCorp"
                avatar="MC"
              />
              <TestimonialCard
                quote="We switched from Typeform and haven't looked back. Better features at a fraction of the cost."
                author="Emily Davis"
                role="Marketing Lead"
                company="GrowthStart"
                avatar="ED"
              />
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section id="pricing" className="section bg-white">
          <div className="container">
            <div className="text-center mb-16 space-y-4">
              <h2 className="text-slate-900">Simple, Transparent Pricing</h2>
              <p className="text-xl text-slate-600 max-w-2xl mx-auto">
                Choose the plan that fits your needs. No hidden fees.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 items-start">
              {/* Free Plan */}
              <Card className="p-6 border-slate-200">
                <CardContent className="p-0 space-y-6">
                  <div className="space-y-2">
                    <h3 className="text-2xl font-bold">Free</h3>
                    <div className="text-4xl font-bold">
                      $0
                      <span className="text-lg text-slate-500 font-normal">/mo</span>
                    </div>
                    <p className="text-slate-600">Perfect for individuals getting started.</p>
                  </div>
                  <Button variant="outline" className="w-full h-12 text-lg bg-transparent">
                    Start for Free
                  </Button>
                  <ul className="space-y-3">
                    <PricingFeature text="3 active surveys" />
                    <PricingFeature text="100 responses / month" />
                    <PricingFeature text="Basic question types" />
                    <PricingFeature text="Standard analytics" />
                    <PricingFeature text="Email support" />
                  </ul>
                </CardContent>
              </Card>

              {/* Pro Plan */}
              <Card className="p-6 border-[#00a368] ring-2 ring-[#00a368] shadow-lg relative">
                <div className="absolute top-0 right-0 -mt-3 -mr-3">
                  <Badge className="bg-[#00a368] hover:bg-[#008c59] text-white px-3 py-1 text-sm">Most Popular</Badge>
                </div>
                <CardContent className="p-0 space-y-6">
                  <div className="space-y-2">
                    <h3 className="text-2xl font-bold">Pro</h3>
                    <div className="text-4xl font-bold">
                      $29
                      <span className="text-lg text-slate-500 font-normal">/mo</span>
                    </div>
                    <p className="text-slate-600">For growing teams and businesses.</p>
                  </div>
                  <Button className="w-full h-12 text-lg bg-[#00a368] hover:bg-[#008c59]">Start Free Trial</Button>
                  <ul className="space-y-3">
                    <PricingFeature text="Unlimited surveys" />
                    <PricingFeature text="10,000 responses / month" />
                    <PricingFeature text="All question types" />
                    <PricingFeature text="Logic & branching" />
                    <PricingFeature text="Custom branding" />
                    <PricingFeature text="Priority support" />
                  </ul>
                </CardContent>
              </Card>

              {/* Enterprise Plan */}
              <Card className="p-6 border-slate-200 bg-slate-50">
                <CardContent className="p-0 space-y-6">
                  <div className="space-y-2">
                    <h3 className="text-2xl font-bold">Enterprise</h3>
                    <div className="text-4xl font-bold">Custom</div>
                    <p className="text-slate-600">For large organizations with specific needs.</p>
                  </div>
                  <Button variant="outline" className="w-full h-12 text-lg bg-transparent">
                    Contact Sales
                  </Button>
                  <ul className="space-y-3">
                    <PricingFeature text="Unlimited responses" />
                    <PricingFeature text="API access & Webhooks" />
                    <PricingFeature text="SSO & Advanced Security" />
                    <PricingFeature text="Dedicated Success Manager" />
                    <PricingFeature text="Custom contracts" />
                    <PricingFeature text="SLA guarantees" />
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 bg-[#00a368] text-white">
          <div className="container text-center space-y-8">
            <h2 className="text-3xl md:text-5xl font-bold">Ready to create better surveys?</h2>
            <p className="text-xl text-white/90 max-w-2xl mx-auto">
              Join thousands of teams using Super Survey to gather actionable insights.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Link href="/register">
                <Button size="lg" className="bg-white text-[#00a368] hover:bg-slate-100 h-14 px-8 text-lg font-bold">
                  Get Started Free
                </Button>
              </Link>
            </div>
            <p className="text-sm text-white/80">No credit card required · 14-day free trial on Pro plans</p>
          </div>
        </section>
      </main>

      <footer className="bg-slate-900 text-slate-300 py-16">
        <div className="container">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div className="space-y-4">
              <div className="flex items-center gap-2 font-bold text-xl text-white">
                <Layout className="h-6 w-6" />
                <span>Super Survey</span>
              </div>
              <p className="text-sm text-slate-400">
                The modern survey platform for teams who care about data quality and user experience.
              </p>
              <div className="flex gap-4">
                <a href="#" className="hover:text-white transition-colors">
                  <Twitter className="h-5 w-5" />
                </a>
                <a href="#" className="hover:text-white transition-colors">
                  <Linkedin className="h-5 w-5" />
                </a>
                <a href="#" className="hover:text-white transition-colors">
                  <Github className="h-5 w-5" />
                </a>
              </div>
            </div>

            <div>
              <h4 className="font-bold text-white mb-4">Product</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link href="#features" className="hover:text-white transition-colors">
                    Features
                  </Link>
                </li>
                <li>
                  <Link href="#pricing" className="hover:text-white transition-colors">
                    Pricing
                  </Link>
                </li>
                <li>
                  <Link href="/templates" className="hover:text-white transition-colors">
                    Templates
                  </Link>
                </li>
                <li>
                  <Link href="/integrations" className="hover:text-white transition-colors">
                    Integrations
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-white mb-4">Resources</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link href="/help" className="hover:text-white transition-colors">
                    Documentation
                  </Link>
                </li>
                <li>
                  <Link href="/help" className="hover:text-white transition-colors">
                    Help Center
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white transition-colors">
                    API Docs
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white transition-colors">
                    Blog
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-white mb-4">Company</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link href="#" className="hover:text-white transition-colors">
                    About
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white transition-colors">
                    Careers
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white transition-colors">
                    Contact
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white transition-colors">
                    Privacy Policy
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-slate-500">© {new Date().getFullYear()} Super Survey. All rights reserved.</p>
            <div className="flex gap-8 text-sm text-slate-500">
              <Link href="#" className="hover:text-white transition-colors">
                Terms
              </Link>
              <Link href="#" className="hover:text-white transition-colors">
                Privacy
              </Link>
              <Link href="#" className="hover:text-white transition-colors">
                Cookies
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
function FeatureCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode
  title: string
  description: string
}) {
  return (
    <div className="bg-white p-8 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-all card-hover">
      <div className="mb-4">{icon}</div>
      <h3 className="text-xl font-bold text-slate-900 mb-2">{title}</h3>
      <p className="text-slate-600">{description}</p>
    </div>
  )
}
function UseCaseCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode
  title: string
  description: string
}) {
  return (
    <div className="flex gap-4 p-6 rounded-lg border border-slate-100 bg-slate-50/50 hover:bg-white hover:shadow-md transition-all card-hover">
      <div className="shrink-0 mt-1">{icon}</div>
      <div>
        <h3 className="font-bold text-slate-900 mb-1">{title}</h3>
        <p className="text-sm text-slate-600">{description}</p>
      </div>
    </div>
  )
}
function TestimonialCard({
  quote,
  author,
  role,
  company,
  avatar,
}: {
  quote: string
  author: string
  role: string
  company: string
  avatar: string
}) {
  return (
    <Card className="h-full card-hover">
      <CardContent className="p-6 flex flex-col h-full">
        <div className="flex gap-1 text-yellow-400 mb-4">
          <Star className="h-4 w-4 fill-current" />
          <Star className="h-4 w-4 fill-current" />
          <Star className="h-4 w-4 fill-current" />
          <Star className="h-4 w-4 fill-current" />
          <Star className="h-4 w-4 fill-current" />
        </div>
        <p className="text-slate-700 italic mb-6 flex-1">"{quote}"</p>
        <div className="flex items-center gap-3">
          <Avatar>
            <AvatarFallback className="bg-[#00a368]/10 text-[#00a368]">{avatar}</AvatarFallback>
          </Avatar>
          <div>
            <div className="font-bold text-sm text-slate-900">{author}</div>
            <div className="text-xs text-slate-500">
              {role}, {company}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
function PricingFeature({
  text,
}: {
  text: string
}) {
  return (
    <li className="flex items-center gap-3 text-sm text-slate-600">
      <Check className="h-4 w-4 text-[#00a368] shrink-0" />
      <span>{text}</span>
    </li>
  )
}

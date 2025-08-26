import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { GraduationCap, DollarSign, Clock, Shield, Users, BookOpen, CheckCircle, XCircle } from "lucide-react"

export function BenefitsSection() {
  const benefits = [
    {
      icon: GraduationCap,
      title: "Student-First Requirements",
      description:
        "No business registration, tax documents, or enterprise paperwork. Just your student ID and university email.",
      highlight: "vs. Enterprise APIs requiring complex documentation",
    },
    {
      icon: DollarSign,
      title: "Affordable Student Pricing",
      description:
        "Pay-as-you-grow pricing starting from ₦0. No monthly fees, setup costs, or minimum transaction requirements.",
      highlight: "vs. ₦50,000+ setup fees and monthly subscriptions",
    },
    {
      icon: Clock,
      title: "5-Minute Setup",
      description:
        "Get your API keys instantly. Start accepting payments in your student projects within minutes, not weeks.",
      highlight: "vs. 2-4 weeks approval process for traditional APIs",
    },
    {
      icon: Shield,
      title: "Bank-Grade Security",
      description:
        "PCI DSS compliant infrastructure with fraud protection. Your student projects get enterprise-level security.",
      highlight: "Same security standards as major fintech companies",
    },
    {
      icon: Users,
      title: "Student Developer Community",
      description:
        "Join a community of African student developers. Share projects, get help, and collaborate on ideas.",
      highlight: "Connect with peers building the future of African fintech",
    },
    {
      icon: BookOpen,
      title: "Learning-Focused Documentation",
      description:
        "Tutorials designed for students learning to build. From basic integration to advanced payment flows.",
      highlight: "Step-by-step guides for common student project scenarios",
    },
  ]

  const comparison = [
    {
      feature: "Setup Time",
      traditional: "2-4 weeks",
      starterpay: "5 minutes",
      isAdvantage: true,
    },
    {
      feature: "Requirements",
      traditional: "Business registration, tax docs",
      starterpay: "Student ID only",
      isAdvantage: true,
    },
    {
      feature: "Monthly Fees",
      traditional: "₦15,000 - ₦50,000",
      starterpay: "₦0",
      isAdvantage: true,
    },
    {
      feature: "Transaction Fees",
      traditional: "3.9% + ₦100",
      starterpay: "2.9% + ₦50",
      isAdvantage: true,
    },
    {
      feature: "Support",
      traditional: "Business hours only",
      starterpay: "Student-friendly 24/7",
      isAdvantage: true,
    },
  ]

  return (
    <section className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center mb-16">
          <Badge variant="outline" className="mb-4">
            Why StarterPay?
          </Badge>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-6">
            Built for Student Developers, Not Enterprises
          </h2>
          <p className="text-lg text-muted-foreground">
            Traditional payment APIs are designed for established businesses. We're designed for ambitious students
            building the next generation of African tech.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 mb-20">
          {benefits.map((benefit, index) => (
            <Card key={index} className="relative overflow-hidden border-0 shadow-sm hover:shadow-md transition-shadow">
              <CardHeader className="pb-4">
                <div className="flex items-center gap-3 mb-2">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    <benefit.icon className="h-5 w-5 text-primary" />
                  </div>
                  <CardTitle className="text-lg">{benefit.title}</CardTitle>
                </div>
                <CardDescription className="text-base leading-relaxed">{benefit.description}</CardDescription>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="rounded-lg bg-muted/50 p-3">
                  <p className="text-sm text-muted-foreground font-medium">{benefit.highlight}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Comparison Table */}
        <div className="mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <h3 className="text-2xl font-bold mb-4">StarterPay vs Traditional Payment APIs</h3>
            <p className="text-muted-foreground">See how we compare to enterprise-focused payment solutions</p>
          </div>

          <div className="overflow-hidden rounded-lg border bg-card">
            <div className="grid grid-cols-3 gap-0">
              {/* Header */}
              <div className="bg-muted/50 p-4 font-semibold">Feature</div>
              <div className="bg-muted/50 p-4 font-semibold text-center">Traditional APIs</div>
              <div className="bg-muted/50 p-4 font-semibold text-center">StarterPay</div>

              {/* Comparison Rows */}
              {comparison.map((item, index) => (
                <>
                  <div key={`feature-${index}`} className="p-4 border-t font-medium">
                    {item.feature}
                  </div>
                  <div
                    key={`traditional-${index}`}
                    className="p-4 border-t text-center flex items-center justify-center gap-2"
                  >
                    <XCircle className="h-4 w-4 text-red-500" />
                    <span className="text-muted-foreground">{item.traditional}</span>
                  </div>
                  <div
                    key={`starterpay-${index}`}
                    className="p-4 border-t text-center flex items-center justify-center gap-2"
                  >
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span className="font-semibold text-green-700">{item.starterpay}</span>
                  </div>
                </>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

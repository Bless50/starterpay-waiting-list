"use client"

import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { UserCheck, Code, Zap, ArrowRight, Copy } from "lucide-react"

export function HowItWorksSection() {
  const steps = [
    {
      number: "01",
      icon: UserCheck,
      title: "Sign Up with Student ID",
      description: "Create your account using your university email and student ID. No business documents required.",
      details: "Verification takes less than 5 minutes",
      color: "bg-blue-500",
    },
    {
      number: "02",
      icon: Code,
      title: "Get Your API Keys",
      description: "Receive your sandbox and live API keys instantly. Start testing payments right away.",
      details: "Full documentation and code examples included",
      color: "bg-green-500",
    },
    {
      number: "03",
      icon: Zap,
      title: "Start Accepting Payments",
      description: "Integrate our simple API into your projects and start accepting payments from day one.",
      details: "Go live when you're ready, no additional approval needed",
      color: "bg-purple-500",
    },
  ]

  const codeExample = `// Install the StarterPay SDK
npm install starterpay

// Initialize and accept payments
import { StarterPay } from 'starterpay'

const sp = new StarterPay('sk_test_1234567890abcdef')

const payment = await sp.charges.create({
  amount: 5000, // ₦50.00
  currency: 'NGN',
  email: 'customer@example.com',
  metadata: {
    student_project: 'my-awesome-app'
  }
})

console.log('Payment successful:', payment.id)`

  const scrollToWaitlist = () => {
    const waitlistSection = document.querySelector('[data-section="waitlist"]')
    waitlistSection?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center mb-16">
          <Badge variant="outline" className="mb-4">
            How It Works
          </Badge>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-6">
            From Student ID to Live Payments in Minutes
          </h2>
          <p className="text-lg text-muted-foreground">
            Our streamlined process gets you accepting payments faster than any traditional payment provider.
          </p>
        </div>

        {/* Steps */}
        <div className="grid gap-8 lg:grid-cols-3 mb-16">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              {/* Connector Line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-16 left-full w-full h-0.5 bg-border z-0">
                  <div className="absolute right-0 top-1/2 -translate-y-1/2">
                    <ArrowRight className="h-4 w-4 text-muted-foreground" />
                  </div>
                </div>
              )}

              <Card className="relative z-10 border-0 shadow-sm hover:shadow-md transition-shadow">
                <CardContent className="p-8">
                  {/* Step Number */}
                  <div className="flex items-center gap-4 mb-6">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-full ${step.color} text-white font-bold text-lg`}
                    >
                      {step.number}
                    </div>
                    <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${step.color}/10`}>
                      <step.icon className={`h-5 w-5 ${step.color.replace("bg-", "text-")}`} />
                    </div>
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-semibold mb-3">{step.title}</h3>
                  <p className="text-muted-foreground mb-4 leading-relaxed">{step.description}</p>

                  {/* Details Badge */}
                  <div className="inline-flex items-center rounded-full bg-muted px-3 py-1 text-sm text-muted-foreground">
                    {step.details}
                  </div>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>

        {/* Code Example */}
        <div className="mx-auto max-w-4xl">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold mb-4">See How Simple It Is</h3>
            <p className="text-muted-foreground">
              Here's all the code you need to start accepting payments in your student projects
            </p>
          </div>

          <Card className="bg-slate-950 text-slate-50 overflow-hidden">
            <CardContent className="p-0">
              {/* Terminal Header */}
              <div className="flex items-center justify-between px-6 py-4 bg-slate-900 border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <div className="h-3 w-3 rounded-full bg-red-500" />
                  <div className="h-3 w-3 rounded-full bg-yellow-500" />
                  <div className="h-3 w-3 rounded-full bg-green-500" />
                  <span className="ml-2 text-sm text-slate-400">payment-integration.js</span>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-8 px-3 text-slate-400 hover:text-slate-50 hover:bg-slate-800"
                >
                  <Copy className="h-4 w-4 mr-2" />
                  Copy
                </Button>
              </div>

              {/* Code Content */}
              <div className="p-6 overflow-x-auto">
                <pre className="text-sm leading-relaxed">
                  <code className="text-slate-300">{codeExample}</code>
                </pre>
              </div>
            </CardContent>
          </Card>

          {/* CTA */}
          <div className="text-center mt-12">
            <Button size="lg" className="px-8 py-3 text-base font-semibold" onClick={scrollToWaitlist}>
              Join the Waitlist - Get Early Access
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <p className="text-sm text-muted-foreground mt-3">
              Be among the first 1,000 African student developers to get access
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

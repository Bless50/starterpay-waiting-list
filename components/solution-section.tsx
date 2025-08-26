import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { GraduationCap, Shield, Code2, ArrowRight, CheckCircle } from "lucide-react"

export function SolutionSection() {
  return (
    <section className="py-24 relative">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-4xl">
          {/* Section Header */}
          <div className="text-center mb-16">
            <Badge variant="outline" className="mb-4 bg-emerald-500/10 border-emerald-500/30 text-emerald-400">
              The Solution
            </Badge>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-6 text-white">
              StarterPay: A Student-Friendly Payment API
            </h2>
            <p className="text-lg text-slate-300 max-w-2xl mx-auto">
              We've designed a payment API specifically for students, using institutional verification instead of
              business requirements.
            </p>
          </div>

          {/* Solution Flow */}
          <div className="mb-16">
            <div className="flex items-center justify-center space-x-4 md:space-x-8 text-center">
              <div className="flex flex-col items-center space-y-3 animate-fade-in-up">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-500/20 border border-blue-500/30 shadow-lg shadow-blue-500/10">
                  <GraduationCap className="h-8 w-8 text-blue-400" />
                </div>
                <span className="text-sm text-slate-300 font-medium">Student</span>
              </div>

              <ArrowRight className="h-6 w-6 text-emerald-400" />

              <div className="flex flex-col items-center space-y-3 animate-fade-in-up animation-delay-200">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/20 border border-emerald-500/30 shadow-lg shadow-emerald-500/10">
                  <Shield className="h-8 w-8 text-emerald-400" />
                </div>
                <span className="text-sm text-slate-300 font-medium">Institutional KYC</span>
              </div>

              <ArrowRight className="h-6 w-6 text-emerald-400" />

              <div className="flex flex-col items-center space-y-3 animate-fade-in-up animation-delay-400">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-purple-500/20 border border-purple-500/30 shadow-lg shadow-purple-500/10">
                  <Code2 className="h-8 w-8 text-purple-400" />
                </div>
                <span className="text-sm text-slate-300 font-medium">Payment API</span>
              </div>

              <ArrowRight className="h-6 w-6 text-emerald-400" />

              <div className="flex flex-col items-center space-y-3 animate-fade-in-up animation-delay-600">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-orange-500/20 border border-orange-500/30 shadow-lg shadow-orange-500/10">
                  <CheckCircle className="h-8 w-8 text-orange-400" />
                </div>
                <span className="text-sm text-slate-300 font-medium">App Integration</span>
              </div>
            </div>
          </div>

          {/* Solution Features */}
          <div className="grid gap-6 md:grid-cols-3 mb-12">
            <Card className="bg-slate-800/30 border-slate-700/50 backdrop-blur-sm shadow-xl animate-fade-in-up">
              <CardContent className="p-6 text-center">
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/20">
                  <Shield className="h-6 w-6 text-emerald-400" />
                </div>
                <h3 className="font-semibold mb-2 text-white">Institutional Verification</h3>
                <p className="text-sm text-slate-400">
                  Students authenticate using their school or university credentials instead of business documents
                </p>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/30 border-slate-700/50 backdrop-blur-sm shadow-xl animate-fade-in-up animation-delay-200">
              <CardContent className="p-6 text-center">
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-blue-500/20">
                  <Code2 className="h-6 w-6 text-blue-400" />
                </div>
                <h3 className="font-semibold mb-2 text-white">Sandbox & Production</h3>
                <p className="text-sm text-slate-400">
                  Test apps safely in a real environment while staying compliant with financial regulations
                </p>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/30 border-slate-700/50 backdrop-blur-sm shadow-xl animate-fade-in-up animation-delay-400">
              <CardContent className="p-6 text-center">
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-purple-500/20">
                  <GraduationCap className="h-6 w-6 text-purple-400" />
                </div>
                <h3 className="font-semibold mb-2 text-white">Build and Innovate</h3>
                <p className="text-sm text-slate-400">
                  Gain hands-on experience with mobile money APIs for projects and startups
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}

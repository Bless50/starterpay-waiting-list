import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { AlertTriangle, Building2, FileX, ArrowRight } from "lucide-react"

export function ProblemSection() {
  return (
    <section className="py-24 relative">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-4xl">
          <div className="text-center mb-16">
            <Badge variant="outline" className="mb-4 bg-slate-800/50 border-slate-700 text-slate-300">
              The Problem
            </Badge>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-6 text-white">
              Why Students Can't Access Payment APIs Today
            </h2>
            <p className="text-lg text-slate-300 max-w-2xl mx-auto">
              Students often hit a wall when trying to integrate MTN MoMo, Orange Money, or other payment systems.
              Access is usually restricted to businesses, requiring corporate documents and full KYC.
            </p>
          </div>

          <div className="mb-16">
            <div className="flex items-center justify-center space-x-4 md:space-x-8 text-center">
              <div className="flex flex-col items-center space-y-3 animate-fade-in-up">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-500/20 border border-blue-500/30 shadow-lg shadow-blue-500/10">
                  <Building2 className="h-8 w-8 text-blue-400" />
                </div>
                <span className="text-sm text-slate-300 font-medium">Student</span>
              </div>

              <ArrowRight className="h-6 w-6 text-slate-500 animate-pulse" />

              <div className="flex flex-col items-center space-y-3 animate-fade-in-up animation-delay-200">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-red-500/20 border border-red-500/30 shadow-lg shadow-red-500/10">
                  <AlertTriangle className="h-8 w-8 text-red-400" />
                </div>
                <span className="text-sm text-slate-300 font-medium">Business KYC Barrier</span>
              </div>

              <ArrowRight className="h-6 w-6 text-slate-500 animate-pulse" />

              <div className="flex flex-col items-center space-y-3 animate-fade-in-up animation-delay-400">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-orange-500/20 border border-orange-500/30 shadow-lg shadow-orange-500/10">
                  <FileX className="h-8 w-8 text-orange-400" />
                </div>
                <span className="text-sm text-slate-300 font-medium">Frustration</span>
              </div>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <Card className="bg-slate-800/30 border-slate-700/50 backdrop-blur-sm shadow-xl animate-fade-in-up">
              <CardContent className="p-6">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-red-500/20">
                  <Building2 className="h-6 w-6 text-red-400" />
                </div>
                <h3 className="font-semibold mb-2 text-white">Business Registration Required</h3>
                <p className="text-sm text-slate-400">
                  Payment APIs require formal business registration and corporate documentation that students don't have
                </p>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/30 border-slate-700/50 backdrop-blur-sm shadow-xl animate-fade-in-up animation-delay-200">
              <CardContent className="p-6">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-orange-500/20">
                  <AlertTriangle className="h-6 w-6 text-orange-400" />
                </div>
                <h3 className="font-semibold mb-2 text-white">Complex KYC Process</h3>
                <p className="text-sm text-slate-400">
                  Corporate KYC involves extensive documentation and verification processes designed for businesses
                </p>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/30 border-slate-700/50 backdrop-blur-sm shadow-xl animate-fade-in-up animation-delay-400 md:col-span-2 lg:col-span-1">
              <CardContent className="p-6">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-blue-500/20">
                  <FileX className="h-6 w-6 text-blue-400" />
                </div>
                <h3 className="font-semibold mb-2 text-white">Innovation Barrier</h3>
                <p className="text-sm text-slate-400">
                  This creates a barrier for student innovation and learning in the fintech space
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}

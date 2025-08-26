"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, GraduationCap, Code2 } from "lucide-react"

export function HeroSection() {
  const scrollToWaitlist = () => {
    const waitlistSection = document.querySelector('[data-section="waitlist"]')
    waitlistSection?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section className="relative overflow-hidden pt-32 pb-24 lg:pt-40 lg:pb-32">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-4xl text-center">
          <Badge
            variant="secondary"
            className="mb-6 px-4 py-2 text-sm font-medium bg-slate-800/50 border-slate-700 backdrop-blur-sm animate-fade-in"
          >
            <Code2 className="mr-2 h-4 w-4 text-slate-200" />
            <span className="text-slate-200 font-medium">For Student Developers</span>
          </Badge>

          <h1 className="mb-6 text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl animate-fade-in-up">
            Payments API Designed for{" "}
            <span className="bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent">
              Student Developers
            </span>
          </h1>

          <p className="mx-auto mb-8 max-w-2xl text-lg text-slate-300 sm:text-xl animate-fade-in-up animation-delay-200">
            Build, learn, and test payment-powered apps with real mobile money APIs — no business registration required.
          </p>

          <div className="flex flex-col gap-4 sm:flex-row sm:justify-center animate-fade-in-up animation-delay-400">
            <Button
              size="lg"
              className="group px-8 py-3 text-base font-semibold bg-gradient-to-r from-blue-600 to-emerald-600 hover:from-blue-700 hover:to-emerald-700 shadow-lg shadow-blue-500/25 hover:shadow-xl hover:shadow-blue-500/30 transition-all duration-300"
              onClick={scrollToWaitlist}
            >
              Join the Waiting List
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </div>

          <div className="mt-16 animate-fade-in-up animation-delay-600">
            <div className="mx-auto max-w-md rounded-2xl bg-slate-800/30 backdrop-blur-sm border border-slate-700/50 p-8 shadow-2xl">
              <div className="flex items-center justify-center space-x-4 text-slate-400">
                <div className="flex items-center space-x-2">
                  <GraduationCap className="h-6 w-6" />
                  <span className="text-sm">Student</span>
                </div>
                <ArrowRight className="h-4 w-4" />
                <div className="flex items-center space-x-2">
                  <Code2 className="h-6 w-6" />
                  <span className="text-sm">Build Apps</span>
                </div>
                <ArrowRight className="h-4 w-4" />
                <div className="flex items-center space-x-2">
                  <div className="h-6 w-6 rounded bg-gradient-to-r from-blue-500 to-emerald-500" />
                  <span className="text-sm">Payment API</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

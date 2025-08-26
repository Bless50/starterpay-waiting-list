"use client"

import type React from "react"

import { useState } from "react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { CheckCircle, Loader2, Mail } from "lucide-react"
import { joinWaitlist } from "@/lib/actions/waitlist"

export function WaitlistSection() {
  const [email, setEmail] = useState("")
  const [name, setName] = useState("")
  const [university, setUniversity] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError(null)

    try {
      const result = await joinWaitlist({
        email,
        university: university || null,
        study_field: name || null,
      })

      if (result.success) {
        setIsSuccess(true)
        setEmail("")
        setName("")
        setUniversity("")
      } else {
        setError(result.error || "Something went wrong. Please try again.")
      }
    } catch (err) {
      setError("Something went wrong. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  if (isSuccess) {
    return (
      <section className="py-24 relative">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-2xl text-center">
            <div className="mb-8">
              <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/20 border border-emerald-500/30 shadow-lg shadow-emerald-500/10">
                <CheckCircle className="h-8 w-8 text-emerald-400" />
              </div>
              <h2 className="text-3xl font-bold text-white mb-4">You're on the list!</h2>
              <p className="text-lg text-slate-300 mb-6">
                Welcome to the StarterPay community. We'll notify you as soon as we launch.
              </p>
              <div className="rounded-lg bg-slate-800/50 border border-slate-700/50 p-4 text-sm text-slate-300 backdrop-blur-sm">
                <strong className="text-white">What's next?</strong> We're building something amazing for African
                student developers. Stay tuned for updates on our progress.
              </div>
            </div>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="py-24 relative" data-section="waitlist">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-3xl text-center mb-16">
          <Badge variant="outline" className="mb-4 bg-slate-800/50 border-slate-700 text-slate-300">
            Join the Waiting List
          </Badge>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-6 text-white">Join the Waiting List Today</h2>
          <p className="text-lg text-slate-300">
            Be the first to access StarterPay and start building payment-powered applications. Limited spots available
            for early access.
          </p>
        </div>

        <div className="mx-auto max-w-md">
          <Card className="bg-slate-800/30 border-slate-700/50 backdrop-blur-sm shadow-2xl animate-fade-in-up">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-white">
                <Mail className="h-5 w-5" />
                Sign Up Now
              </CardTitle>
              <CardDescription className="text-slate-400">
                Get notified when StarterPay launches and join the community of student developers.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-slate-300">
                    Name
                  </Label>
                  <Input
                    id="name"
                    type="text"
                    placeholder="Your full name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    disabled={isLoading}
                    className="bg-slate-900/50 border-slate-600 text-white placeholder:text-slate-500 focus:border-blue-500"
                  />
                </div>

                {/* Email */}
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-slate-300">
                    Email
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="your.email@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    disabled={isLoading}
                    className="bg-slate-900/50 border-slate-600 text-white placeholder:text-slate-500 focus:border-blue-500"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="university" className="text-slate-300">
                    Institution/School
                  </Label>
                  <Input
                    id="university"
                    type="text"
                    placeholder="e.g., University of Lagos, Covenant University"
                    value={university}
                    onChange={(e) => setUniversity(e.target.value)}
                    disabled={isLoading}
                    className="bg-slate-900/50 border-slate-600 text-white placeholder:text-slate-500 focus:border-blue-500"
                  />
                </div>

                {/* Error Message */}
                {error && (
                  <div className="rounded-lg bg-red-500/10 border border-red-500/30 p-3 text-sm text-red-400">
                    {error}
                  </div>
                )}

                <Button
                  type="submit"
                  className="w-full bg-gradient-to-r from-blue-600 to-emerald-600 hover:from-blue-700 hover:to-emerald-700 shadow-lg shadow-blue-500/25 hover:shadow-xl hover:shadow-blue-500/30 transition-all duration-300"
                  size="lg"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Joining Waitlist...
                    </>
                  ) : (
                    "Sign Up Now"
                  )}
                </Button>

                <p className="text-xs text-slate-400 text-center">
                  We respect your privacy — your information is safe and only used to grant access to StarterPay.
                </p>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}

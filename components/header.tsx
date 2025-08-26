"use client"

import { Badge } from "@/components/ui/badge"
import { Code2 } from "lucide-react"
import Link from "next/link"

export function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-slate-800/50 bg-slate-950/80 backdrop-blur-sm">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center space-x-3">
            <Link href="/" className="flex items-center space-x-3 hover:opacity-80 transition-opacity cursor-pointer">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-r from-blue-600 to-emerald-600">
                <Code2 className="h-4 w-4 text-white" />
              </div>
              <span className="text-xl font-bold text-white">StarterPay</span>
            </Link>
            <Badge variant="secondary" className="ml-2 bg-slate-800/50 border-slate-700 text-xs">
              <span className="text-slate-200 font-medium">Beta</span>
            </Badge>
          </div>

          <div className="text-sm text-slate-400">Payments API for Student Developers</div>
        </div>
      </div>
    </header>
  )
}

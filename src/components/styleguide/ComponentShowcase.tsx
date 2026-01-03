"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ChevronDown, ChevronUp, Copy, Check } from "lucide-react"

interface ComponentShowcaseProps {
  title: string
  description?: string
  code: string
  children: React.ReactNode
}

export function ComponentShowcase({ title, description, code, children }: ComponentShowcaseProps) {
  const [isCodeOpen, setIsCodeOpen] = useState(false)
  const [isCopied, setIsCopied] = useState(false)

  const handleCopy = () => {
    navigator.clipboard.writeText(code)
    setIsCopied(true)
    setTimeout(() => setIsCopied(false), 2000)
  }

  return (
    <Card className="overflow-hidden border-slate-200 shadow-sm">
      <CardHeader className="bg-slate-50/50 border-b pb-4">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-lg font-semibold text-slate-900">{title}</CardTitle>
            {description && <CardDescription className="mt-1">{description}</CardDescription>}
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <div className="p-6 bg-white min-h-[150px] flex items-center justify-center border-b border-slate-100">
          <div className="w-full max-w-3xl mx-auto">{children}</div>
        </div>

        <div className="bg-slate-50">
          <div className="flex items-center justify-between px-4 py-2 border-b border-slate-100">
            <span className="text-xs font-medium text-slate-500 uppercase tracking-wider">Code</span>
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="sm"
                className="h-8 text-xs gap-1.5 text-slate-500 hover:text-slate-900"
                onClick={handleCopy}
              >
                {isCopied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                {isCopied ? "Copied" : "Copy"}
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="h-8 w-8 p-0 text-slate-500 hover:text-slate-900"
                onClick={() => setIsCodeOpen(!isCodeOpen)}
              >
                {isCodeOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
              </Button>
            </div>
          </div>

          {isCodeOpen && (
            <div className="p-4 overflow-x-auto bg-slate-900 text-slate-50 text-sm font-mono">
              <pre>
                <code>{code}</code>
              </pre>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}

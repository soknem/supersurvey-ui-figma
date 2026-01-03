"use client"

import { Label } from "@/components/ui/label"

import type React from "react"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { ArrowLeft, Wand2, FileText, LayoutTemplate } from "lucide-react"
import Link from "next/link"
export default function NewSurveyPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    // Simulate API call
    setTimeout(() => {
      router.push("/surveys/123/edit")
    }, 1000)
  }
  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <Link href="/dashboard" className="inline-flex items-center text-gray-500 hover:text-gray-900 mb-6">
        <ArrowLeft className="h-4 w-4 mr-2" />
        Back to Dashboard
      </Link>

      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Create New Survey</h1>
        <p className="text-gray-500 mt-2">Choose how you want to start building your survey.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <Card className="p-6 cursor-pointer hover:border-[#00a368] transition-all hover:shadow-md group">
          <div className="h-12 w-12 bg-green-100 rounded-lg flex items-center justify-center text-[#00a368] mb-4 group-hover:scale-110 transition-transform">
            <FileText className="h-6 w-6" />
          </div>
          <h3 className="text-lg font-semibold mb-2">Start from Scratch</h3>
          <p className="text-sm text-gray-500">Build a survey from the ground up with our easy editor.</p>
        </Card>

        <Card className="p-6 cursor-pointer hover:border-[#00a368] transition-all hover:shadow-md group">
          <div className="h-12 w-12 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600 mb-4 group-hover:scale-110 transition-transform">
            <LayoutTemplate className="h-6 w-6" />
          </div>
          <h3 className="text-lg font-semibold mb-2">Use a Template</h3>
          <p className="text-sm text-gray-500">Choose from 50+ expert-designed templates.</p>
        </Card>

        <Card className="p-6 cursor-pointer hover:border-[#00a368] transition-all hover:shadow-md group">
          <div className="h-12 w-12 bg-purple-100 rounded-lg flex items-center justify-center text-purple-600 mb-4 group-hover:scale-110 transition-transform">
            <Wand2 className="h-6 w-6" />
          </div>
          <h3 className="text-lg font-semibold mb-2">Generate with AI</h3>
          <p className="text-sm text-gray-500">Describe your goal and let AI build it for you.</p>
        </Card>
      </div>

      <div className="border-t pt-8">
        <h2 className="text-xl font-semibold mb-6">Survey Details</h2>
        <form onSubmit={handleCreate} className="max-w-2xl space-y-6">
          <div className="space-y-2">
            <Label htmlFor="title">Survey Title</Label>
            <Input id="title" placeholder="e.g., Customer Feedback 2023" required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="description">Description (Optional)</Label>
            <Textarea id="description" placeholder="Briefly describe the purpose of this survey..." />
          </div>

          <div className="flex justify-end gap-4 pt-4">
            <Button type="button" variant="ghost" onClick={() => router.back()}>
              Cancel
            </Button>
            <Button type="submit" className="bg-[#00a368] hover:bg-[#008f5b] text-white" disabled={loading}>
              {loading ? "Creating..." : "Create Survey"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}

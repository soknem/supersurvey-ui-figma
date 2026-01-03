"use client"

import type React from "react"

import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import * as Icons from "lucide-react"

export function IconGrid() {
  const [search, setSearch] = useState("")
  const [copiedIcon, setCopiedIcon] = useState<string | null>(null)

  // Filter out non-component exports and filter by search
  const iconList = Object.keys(Icons)
    .filter((key) => key !== "createLucideIcon" && key !== "default" && !key.startsWith("Lucide"))
    .filter((key) => key.toLowerCase().includes(search.toLowerCase()))
    .sort()
    .slice(0, 100) // Limit to 100 for performance in this demo

  const handleCopy = (name: string) => {
    navigator.clipboard.writeText(name)
    setCopiedIcon(name)
    setTimeout(() => setCopiedIcon(null), 2000)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4 max-w-md">
        <Input
          placeholder="Search icons..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full"
        />
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-4">
        {iconList.map((name) => {
          // @ts-ignore - Dynamic access to icons
          const IconComponent = Icons[name as keyof typeof Icons] as React.ElementType
          if (!IconComponent) return null

          return (
            <Button
              key={name}
              variant="outline"
              className="h-24 flex flex-col gap-2 hover:border-[#00a368] hover:text-[#00a368] bg-transparent"
              onClick={() => handleCopy(name)}
            >
              <IconComponent className="h-6 w-6" />
              <span className="text-[10px] truncate w-full text-center font-normal">
                {copiedIcon === name ? "Copied!" : name}
              </span>
            </Button>
          )
        })}
      </div>

      {iconList.length === 0 && (
        <div className="text-center py-12 text-slate-500">No icons found matching "{search}"</div>
      )}

      <div className="text-xs text-slate-400 text-center pt-4">
        Showing {iconList.length} icons (limited for performance)
      </div>
    </div>
  )
}

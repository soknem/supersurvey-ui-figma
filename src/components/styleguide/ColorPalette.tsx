"use client"
import { Copy } from "lucide-react"

interface ColorSwatchProps {
  name: string
  value: string
  textColor?: string
  className?: string
}

function ColorSwatch({ name, value, textColor = "text-white", className }: ColorSwatchProps) {
  const copyToClipboard = () => {
    navigator.clipboard.writeText(value)
  }

  return (
    <div className="flex flex-col gap-2">
      <div
        className={`h-24 w-full rounded-lg shadow-sm flex items-end justify-between p-3 relative group cursor-pointer ${className}`}
        style={{
          backgroundColor: value,
        }}
        onClick={copyToClipboard}
      >
        <div className={`font-medium text-sm ${textColor}`}>{name}</div>
        <div className={`text-xs opacity-80 ${textColor}`}>{value}</div>

        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/10 rounded-lg">
          <Copy className={`h-5 w-5 ${textColor}`} />
        </div>
      </div>
    </div>
  )
}

export function ColorPalette() {
  return (
    <div className="space-y-8">
      <section>
        <h3 className="text-lg font-semibold mb-4">Primary Colors</h3>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          <ColorSwatch name="Primary 50" value="#f0fdf4" textColor="text-slate-900" />
          <ColorSwatch name="Primary 100" value="#dcfce7" textColor="text-slate-900" />
          <ColorSwatch name="Primary 200" value="#bbf7d0" textColor="text-slate-900" />
          <ColorSwatch name="Primary 300" value="#86efac" textColor="text-slate-900" />
          <ColorSwatch name="Primary 400" value="#4ade80" textColor="text-slate-900" />
          <ColorSwatch name="Primary 500" value="#22c55e" />
          <ColorSwatch name="Primary 600" value="#00a368" className="ring-2 ring-offset-2 ring-[#00a368]" />
          <ColorSwatch name="Primary 700" value="#15803d" />
          <ColorSwatch name="Primary 800" value="#166534" />
          <ColorSwatch name="Primary 900" value="#14532d" />
        </div>
      </section>

      <section>
        <h3 className="text-lg font-semibold mb-4">Semantic Colors</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <ColorSwatch name="Success" value="#22c55e" />
          <ColorSwatch name="Warning" value="#eab308" />
          <ColorSwatch name="Error" value="#ef4444" />
          <ColorSwatch name="Info" value="#3b82f6" />
        </div>
      </section>

      <section>
        <h3 className="text-lg font-semibold mb-4">Neutral Colors</h3>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          <ColorSwatch name="Slate 50" value="#f8fafc" textColor="text-slate-900" />
          <ColorSwatch name="Slate 100" value="#f1f5f9" textColor="text-slate-900" />
          <ColorSwatch name="Slate 200" value="#e2e8f0" textColor="text-slate-900" />
          <ColorSwatch name="Slate 300" value="#cbd5e1" textColor="text-slate-900" />
          <ColorSwatch name="Slate 400" value="#94a3b8" />
          <ColorSwatch name="Slate 500" value="#64748b" />
          <ColorSwatch name="Slate 600" value="#475569" />
          <ColorSwatch name="Slate 700" value="#334155" />
          <ColorSwatch name="Slate 800" value="#1e293b" />
          <ColorSwatch name="Slate 900" value="#0f172a" />
        </div>
      </section>
    </div>
  )
}

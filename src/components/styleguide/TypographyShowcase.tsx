export function TypographyShowcase() {
  return (
    <div className="space-y-8">
      <section>
        <h3 className="text-lg font-semibold mb-6 pb-2 border-b">Headings</h3>
        <div className="space-y-6">
          <div className="flex flex-col md:flex-row md:items-center gap-4">
            <div className="w-32 text-sm text-slate-500 font-mono">H1 / 4xl</div>
            <h1 className="text-4xl font-bold tracking-tight">The quick brown fox jumps over the lazy dog</h1>
          </div>
          <div className="flex flex-col md:flex-row md:items-center gap-4">
            <div className="w-32 text-sm text-slate-500 font-mono">H2 / 3xl</div>
            <h2 className="text-3xl font-bold tracking-tight">The quick brown fox jumps over the lazy dog</h2>
          </div>
          <div className="flex flex-col md:flex-row md:items-center gap-4">
            <div className="w-32 text-sm text-slate-500 font-mono">H3 / 2xl</div>
            <h3 className="text-2xl font-bold tracking-tight">The quick brown fox jumps over the lazy dog</h3>
          </div>
          <div className="flex flex-col md:flex-row md:items-center gap-4">
            <div className="w-32 text-sm text-slate-500 font-mono">H4 / xl</div>
            <h4 className="text-xl font-bold tracking-tight">The quick brown fox jumps over the lazy dog</h4>
          </div>
          <div className="flex flex-col md:flex-row md:items-center gap-4">
            <div className="w-32 text-sm text-slate-500 font-mono">H5 / lg</div>
            <h5 className="text-lg font-bold tracking-tight">The quick brown fox jumps over the lazy dog</h5>
          </div>
        </div>
      </section>

      <section>
        <h3 className="text-lg font-semibold mb-6 pb-2 border-b">Body Text</h3>
        <div className="space-y-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="w-32 text-sm text-slate-500 font-mono pt-1">Lead</div>
            <p className="text-xl text-slate-600">
              A modal dialog that interrupts the user with important content and expects a response.
            </p>
          </div>
          <div className="flex flex-col md:flex-row gap-4">
            <div className="w-32 text-sm text-slate-500 font-mono pt-1">Large</div>
            <p className="text-lg">
              The quick brown fox jumps over the lazy dog. It was the best of times, it was the worst of times.
            </p>
          </div>
          <div className="flex flex-col md:flex-row gap-4">
            <div className="w-32 text-sm text-slate-500 font-mono pt-1">Base</div>
            <p className="text-base">
              The quick brown fox jumps over the lazy dog. It was the best of times, it was the worst of times.
            </p>
          </div>
          <div className="flex flex-col md:flex-row gap-4">
            <div className="w-32 text-sm text-slate-500 font-mono pt-1">Small</div>
            <p className="text-sm text-slate-500">
              The quick brown fox jumps over the lazy dog. It was the best of times, it was the worst of times.
            </p>
          </div>
          <div className="flex flex-col md:flex-row gap-4">
            <div className="w-32 text-sm text-slate-500 font-mono pt-1">Tiny</div>
            <p className="text-xs text-slate-500">
              The quick brown fox jumps over the lazy dog. It was the best of times, it was the worst of times.
            </p>
          </div>
        </div>
      </section>

      <section>
        <h3 className="text-lg font-semibold mb-6 pb-2 border-b">Inline Elements</h3>
        <div className="space-y-4">
          <div className="flex flex-col md:flex-row md:items-center gap-4">
            <div className="w-32 text-sm text-slate-500 font-mono">Inline Code</div>
            <code className="relative rounded bg-slate-100 px-[0.3rem] py-[0.2rem] font-mono text-sm font-semibold text-slate-900">
              @radix-ui/react-alert-dialog
            </code>
          </div>
          <div className="flex flex-col md:flex-row md:items-center gap-4">
            <div className="w-32 text-sm text-slate-500 font-mono">Keyboard</div>
            <div className="text-sm text-slate-600">
              Press{" "}
              <kbd className="pointer-events-none inline-flex h-5 select-none items-center gap-1 rounded border bg-slate-50 px-1.5 font-mono text-[10px] font-medium text-slate-500 opacity-100">
                <span className="text-xs">⌘</span>K
              </kbd>{" "}
              to search
            </div>
          </div>
          <div className="flex flex-col md:flex-row gap-4">
            <div className="w-32 text-sm text-slate-500 font-mono pt-1">Blockquote</div>
            <blockquote className="mt-6 border-l-2 border-slate-300 pl-6 italic text-slate-800">
              "After all," he said, "everyone has a favorite font. Mine is Inter."
            </blockquote>
          </div>
        </div>
      </section>
    </div>
  )
}

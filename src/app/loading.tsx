import React from 'react';
import { Loader2 } from 'lucide-react';
export default function Loading() {
  return <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50">
      <div className="flex flex-col items-center gap-4">
        <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-[#00a368]/10 text-[#00a368]">
          <Loader2 className="h-8 w-8 animate-spin" />
        </div>
        <h2 className="text-xl font-semibold text-slate-900">
          Loading Super Survey...
        </h2>
      </div>
    </div>;
}

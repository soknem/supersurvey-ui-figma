import Link from "next/link"
import { Button } from "@/components/ui/button"
import { FileQuestion } from "lucide-react"

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50 p-4 text-center">
      <div className="mb-6 rounded-full bg-slate-100 p-6">
        <FileQuestion className="h-12 w-12 text-slate-400" />
      </div>
      <h1 className="mb-2 text-4xl font-bold text-slate-900">404</h1>
      <h2 className="mb-4 text-xl font-semibold text-slate-700">Page Not Found</h2>
      <p className="mb-8 max-w-md text-slate-500">The page you are looking for doesn't exist or has been moved.</p>
      <div className="flex gap-4">
        <Link href="/dashboard">
          <Button>Return to Dashboard</Button>
        </Link>
        <Link href="/">
          <Button variant="outline">Go Home</Button>
        </Link>
      </div>
    </div>
  )
}

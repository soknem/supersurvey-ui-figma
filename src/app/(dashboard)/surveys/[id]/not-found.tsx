import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Search } from "lucide-react"
export default function SurveyNotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center p-4 text-center">
      <div className="mb-6 rounded-full bg-slate-100 p-6">
        <Search className="h-12 w-12 text-slate-400" />
      </div>
      <h2 className="mb-2 text-2xl font-bold text-slate-900">Survey Not Found</h2>
      <p className="mb-8 max-w-md text-slate-500">
        The survey you're looking for might have been deleted, archived, or you may not have permission to view it.
      </p>
      <div className="flex gap-4">
        <Link href="/dashboard/surveys">
          <Button variant="outline">Browse Surveys</Button>
        </Link>
        <Link href="/dashboard/surveys/new">
          <Button>Create New Survey</Button>
        </Link>
      </div>
    </div>
  )
}

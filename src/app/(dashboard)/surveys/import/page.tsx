import { ImportWizard } from "@/components/import-export/ImportWizard"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"
export default function ImportSurveyPage() {
  return (
    <div className="p-8 max-w-5xl mx-auto">
      <div className="mb-8">
        <Link href="/surveys" className="inline-flex items-center text-sm text-gray-500 hover:text-gray-900 mb-4">
          <ArrowLeft className="h-4 w-4 mr-1" />
          Back to Surveys
        </Link>
        <h1 className="text-3xl font-bold text-gray-900">Import Survey</h1>
        <p className="text-gray-500 mt-2">Bring your existing surveys from other platforms or file backups.</p>
      </div>

      <ImportWizard />
    </div>
  )
}

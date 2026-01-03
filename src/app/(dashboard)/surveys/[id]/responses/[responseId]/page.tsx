import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ResponseDetail } from "@/components/responses/ResponseDetail"
import { ArrowLeft, Clock, Calendar, Globe, Trash2, Flag, Download } from "lucide-react"
import Link from "next/link"
// Mock detailed response data
const mockResponseDetail = {
  id: "RES-001",
  submittedAt: "Oct 25, 2023, 2:30 PM",
  timeTaken: "2m 15s",
  status: "Completed",
  ip: "192.168.1.1",
  userAgent: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)...",
  answers: [
    {
      question: "How satisfied are you with our service?",
      questionConfig: {
        type: "Single Choice",
        options: ["Very Satisfied", "Satisfied", "Neutral", "Dissatisfied"],
      },
      answer: "Very Satisfied",
    },
    {
      question: "Rate your overall experience",
      questionConfig: {
        type: "Rating",
        maxRating: 5,
      },
      answer: 5,
    },
    {
      question: "Which features do you use most?",
      questionConfig: {
        type: "Multi Choice",
        options: ["Surveys", "Analytics", "Templates", "API"],
      },
      answer: ["Surveys", "Analytics"],
    },
    {
      question: "How likely are you to recommend us?",
      questionConfig: {
        type: "NPS",
      },
      answer: 9,
      npsFollowUp: "Great user interface and easy to use.",
    },
    {
      question: "Please rate the following aspects",
      questionConfig: {
        type: "Matrix",
        rows: ["Speed", "Design", "Support"],
        columns: ["Poor", "Fair", "Good", "Excellent"],
      },
      answer: {
        Speed: "Excellent",
        Design: "Good",
        Support: "Excellent",
      },
    },
    {
      question: "Any other feedback?",
      questionConfig: {
        type: "Text",
      },
      answer: "Keep up the good work! Would love to see more export options.",
    },
  ],
}
export default function ResponseDetailPage({
  params,
}: {
  params: {
    id: string
    responseId: string
  }
}) {
  return (
    <div className="p-6 max-w-5xl mx-auto space-y-6">
      <div className="flex items-center gap-4 mb-6">
        <Link href={`/surveys/${params.id}/responses`}>
          <Button variant="outline" className="h-10 w-10 p-0 rounded-full bg-transparent">
            <ArrowLeft className="h-5 w-5" />
          </Button>
        </Link>
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold text-gray-900">Response {params.responseId}</h1>
            <Badge className="bg-green-100 text-green-800 border-green-200 hover:bg-green-200">
              {mockResponseDetail.status}
            </Badge>
          </div>
          <p className="text-gray-500 text-sm mt-1">Survey ID: {params.id}</p>
        </div>
        <div className="ml-auto flex gap-2">
          <Button variant="outline">
            <Flag className="h-4 w-4 mr-2" />
            Flag
          </Button>
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
          <Button
            variant="outline"
            className="text-red-600 hover:bg-red-50 hover:text-red-700 border-red-200 bg-transparent"
          >
            <Trash2 className="h-4 w-4 mr-2" />
            Delete
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2">
          <ResponseDetail response={mockResponseDetail} />
        </div>

        {/* Sidebar Metadata */}
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
            <h3 className="font-semibold text-gray-900 mb-4">Metadata</h3>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <Calendar className="h-5 w-5 text-gray-400 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-gray-900">Submitted At</p>
                  <p className="text-sm text-gray-500">{mockResponseDetail.submittedAt}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="h-5 w-5 text-gray-400 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-gray-900">Time Taken</p>
                  <p className="text-sm text-gray-500">{mockResponseDetail.timeTaken}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Globe className="h-5 w-5 text-gray-400 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-gray-900">IP Address</p>
                  <p className="text-sm text-gray-500 font-mono">{mockResponseDetail.ip}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
            <h3 className="font-semibold text-gray-900 mb-4">System Info</h3>
            <div className="space-y-2">
              <p className="text-xs text-gray-500 uppercase font-semibold">User Agent</p>
              <p className="text-sm text-gray-600 break-words bg-gray-50 p-2 rounded">{mockResponseDetail.userAgent}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

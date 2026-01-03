import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Layout, MailCheck } from "lucide-react"

export default function VerifyEmailPage() {
  return (
    <>
      <div className="flex flex-col items-center space-y-2 text-center mb-8">
        <div className="flex items-center gap-2 font-bold text-3xl text-[#00a368]">
          <Layout className="h-8 w-8" />
          <span>Super Survey</span>
        </div>
      </div>

      <Card className="text-center">
        <CardHeader>
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#00a368]/10">
            <MailCheck className="h-8 w-8 text-[#00a368]" />
          </div>
          <CardTitle>Check your email</CardTitle>
          <CardDescription>We&apos;ve sent a verification link to your email address.</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-slate-500">
            Click the link in the email to verify your account and start creating surveys. If you don&apos;t see it,
            check your spam folder.
          </p>
        </CardContent>
        <CardFooter className="flex flex-col space-y-4">
          <Link href="/login" className="w-full">
            <Button variant="outline" className="w-full bg-transparent">
              Back to Sign In
            </Button>
          </Link>
          <Button variant="link" className="text-sm text-slate-500">
            Resend verification email
          </Button>
        </CardFooter>
      </Card>
    </>
  )
}

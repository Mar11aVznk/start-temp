
import { auth } from "@/lib/auth"
import { headers } from "next/headers"
import { redirect } from "next/navigation"
import { Suspense } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import LogoutButton from "./logout-button"

async function DashboardContent() {
  const session = await auth.api.getSession({
    headers: await headers(),
  })

  if (!session) {
    redirect("/login")
  }

  return (
    <main className="min-h-screen p-8">
      <div className="max-w-4xl mx-auto space-y-6">

        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold">
            Dashboard
          </h1>

          <LogoutButton />
        </div>

        <Card>
          <CardHeader>
            <CardTitle>
              Welcome, {session.user.name}!
            </CardTitle>
          </CardHeader>

          <CardContent>
            <p className="text-muted-foreground">
              You are successfully logged in.
            </p>

            <p className="mt-4">
              Email: {session.user.email}
            </p>
          </CardContent>
        </Card>

      </div>
    </main>
  )
}

export default function DashboardPage() {
  return (
    <Suspense fallback={<p className="p-8">Loading dashboard...</p>}>
      <DashboardContent />
    </Suspense>
  )
}

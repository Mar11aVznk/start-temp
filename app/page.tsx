import Link from "next/link"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">

      {/* Navigation */}
      <nav className="flex items-center justify-between p-6 border-b">
        <h1 className="text-xl font-bold">
          Start Template
        </h1>

        <div className="flex items-center gap-4">
          <Link href="/login">
            Sign in
          </Link>

          <Link
            href="/register"
            className="bg-primary text-primary-foreground px-4 py-2 rounded-md"
          >
            Get started
          </Link>
        </div>
      </nav>

      {/* Hero section */}
      <section className="flex flex-col items-center justify-center text-center min-h-[70vh] px-6">

        <h2 className="text-4xl md:text-6xl font-bold max-w-3xl">
          Build your next project faster
        </h2>

        <p className="text-muted-foreground text-lg max-w-xl mt-6">
          A modern starter template with authentication,
          database integration and everything you need
          to start building.
        </p>

        <div className="flex gap-4 mt-8">
          <Link
            href="/register"
            className="bg-primary text-primary-foreground px-6 py-3 rounded-md"
          >
            Get started
          </Link>

          <Link
            href="/login"
            className="border px-6 py-3 rounded-md"
          >
            Sign in
          </Link>
        </div>

      </section>

    </main>
  )
}
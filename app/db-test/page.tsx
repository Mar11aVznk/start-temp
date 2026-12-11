import { db } from "@/db"
import { user } from "@/db/schema"
import { Suspense } from "react"

async function UsersList() {
  const users = await db.select().from(user)

  return (
    <div>
      <p>Users in database: {users.length}</p>

      {users.map((item) => (
        <div key={item.id} className="border p-4 my-2">
          <p>Name: {item.name}</p>
          <p>Email: {item.email}</p>
        </div>
      ))}
    </div>
  )
}

export default function DatabaseTestPage() {
  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold mb-4">
        Database connection test
      </h1>

      <Suspense fallback={<p>Loading users...</p>}>
        <UsersList />
      </Suspense>
    </main>
  )
}
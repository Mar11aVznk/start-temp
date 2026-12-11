
import { auth } from "@/lib/auth"
import { db } from "@/db"
import { user } from "@/db/schema"
import { eq } from "drizzle-orm"
import { headers } from "next/headers"
import { NextResponse } from "next/server"

export async function GET() {
  // 1. Перевіряємо сесію
  const session = await auth.api.getSession({
    headers: await headers(),
  })

  // 2. Якщо користувач не увійшов — забороняємо доступ
  if (!session) {
    return NextResponse.json(
      { error: "Unauthorized" },
      { status: 401 }
    )
  }

  // 3. Знаходимо користувача за ID із його сесії
  const users = await db
    .select({
      id: user.id,
      name: user.name,
      email: user.email,
    })
    .from(user)
    .where(eq(user.id, session.user.id))
    .limit(1)

  // 4. Повертаємо його дані
  return NextResponse.json(users[0])
}


export async function PATCH(request: Request) {
  // 1. Перевіряємо сесію
  const session = await auth.api.getSession({
    headers: await headers(),
  })

  // 2. Якщо не увійшов — забороняємо зміну
  if (!session) {
    return NextResponse.json(
      { error: "Unauthorized" },
      { status: 401 }
    )
  }

  // 3. Отримуємо нове ім'я з запиту
  const body = await request.json()
  const name = body.name

  // 4. Перевіряємо ім'я
  if (typeof name !== "string" || !name.trim()) {
    return NextResponse.json(
      { error: "Name is required" },
      { status: 400 }
    )
  }

  // 5. Змінюємо ім'я тільки поточного користувача
  await db
    .update(user)
    .set({ name: name.trim() })
    .where(eq(user.id, session.user.id))

  return NextResponse.json({
    message: "Name updated successfully",
  })
}


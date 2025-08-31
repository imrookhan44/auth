import { type NextRequest, NextResponse } from "next/server"
import { generateJWT, setJWTCookie } from "@/lib/auth/jwt"

export async function POST(request: NextRequest) {
  try {
    const { userId, email } = await request.json()

    if (!userId || !email) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    // Generate JWT token
    const token = await generateJWT({
      userId,
      email,
      role: "user",
    })

    // Set HTTP-only cookie
    await setJWTCookie(token)

    return NextResponse.json({ token, message: "Token generated successfully" })
  } catch (error) {
    console.error("Token generation error:", error)
    return NextResponse.json({ error: "Failed to generate token" }, { status: 500 })
  }
}

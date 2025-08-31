import { type NextRequest, NextResponse } from "next/server"
import { verifyJWT, getJWTFromCookies } from "@/lib/auth/jwt"

export async function GET(request: NextRequest) {
  try {
    // Try to get token from cookie first, then from Authorization header
    let token = await getJWTFromCookies()

    if (!token) {
      const authHeader = request.headers.get("authorization")
      token = authHeader?.replace("Bearer ", "") || null
    }

    if (!token) {
      return NextResponse.json({ error: "No token provided" }, { status: 401 })
    }

    const payload = await verifyJWT(token)

    if (!payload) {
      return NextResponse.json({ error: "Invalid token" }, { status: 401 })
    }

    return NextResponse.json({ valid: true, payload })
  } catch (error) {
    console.error("Token verification error:", error)
    return NextResponse.json({ error: "Token verification failed" }, { status: 500 })
  }
}

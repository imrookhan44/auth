import { NextResponse } from "next/server"
import { removeJWTCookie } from "@/lib/auth/jwt"

export async function POST() {
  try {
    await removeJWTCookie()
    return NextResponse.json({ message: "Signed out successfully" })
  } catch (error) {
    console.error("Signout error:", error)
    return NextResponse.json({ error: "Failed to sign out" }, { status: 500 })
  }
}

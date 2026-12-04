import { NextResponse } from "next/server";
import {
  createSessionToken,
  getSessionCookieOptions,
  isSecureRequest,
} from "@/lib/auth";
import { verifyStudentCredentials } from "@/lib/students";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const rollNumber =
      typeof body.rollNumber === "string" ? body.rollNumber.trim() : "";
    const dob = typeof body.dob === "string" ? body.dob.trim() : "";
    const rememberMe = Boolean(body.rememberMe);

    if (!rollNumber || !dob) {
      return NextResponse.json(
        { error: "Please enter both Roll Number and Date of Birth." },
        { status: 400 }
      );
    }

    const student = verifyStudentCredentials(rollNumber, dob);
    if (!student) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    const { token, maxAge } = createSessionToken(student, rememberMe);
    const response = NextResponse.json({ student }, { status: 200 });
    response.cookies.set({
      ...getSessionCookieOptions(maxAge, isSecureRequest(request)),
      value: token,
    });

    return response;
  } catch {
    return NextResponse.json(
      { error: "Unable to process login request." },
      { status: 400 }
    );
  }
}

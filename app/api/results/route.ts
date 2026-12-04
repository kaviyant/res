import { NextResponse } from "next/server";
import { getSessionStudent } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function GET() {
  const student = await getSessionStudent();
  if (!student) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  return NextResponse.json(
    {
      student: {
        id: student.id,
        registerNo: student.registerNo,
        name: student.name,
        programme: student.programme,
        batch: student.batch,
        semester: student.semester,
        examSession: student.examSession,
        avatar: student.avatar,
      },
      results: student.results,
    },
    { status: 200 }
  );
}

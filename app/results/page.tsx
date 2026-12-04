import { redirect } from "next/navigation";
import ResultsTable from "@/components/ResultsTable";
import StudentHeader from "@/components/StudentHeader";
import StudentProfile from "@/components/StudentProfile";
import { getSessionStudent } from "@/lib/auth";
import { getCollegeLogoPath } from "@/lib/students";

export const dynamic = "force-dynamic";

export default async function ResultsPage() {
  const student = await getSessionStudent();
  if (!student) {
    redirect("/login");
  }

  const logoUrl = getCollegeLogoPath();

  return (
    <div className="min-h-screen bg-[#eef2f6]">
      <StudentHeader
        studentName={student.name}
        avatar={student.avatar}
        logoUrl={logoUrl}
      />

      <main className="mx-auto max-w-[1220px] px-2.5 py-4 sm:px-6 sm:py-6">
        <section className="print-card rounded-md border border-slate-200/90 bg-white p-4 shadow-sm sm:p-7">
          <h1 className="border-b border-slate-200 pb-3 text-[13.5px] font-semibold uppercase tracking-wide text-[#00899c] sm:text-[17px]">
            SEMESTER END EXAMINATION RESULTS - {student.examSession}
          </h1>

          <div className="mt-5">
            <StudentProfile student={student} />
          </div>

          <div className="mt-4">
            <ResultsTable results={student.results} />
          </div>
        </section>
      </main>
    </div>
  );
}

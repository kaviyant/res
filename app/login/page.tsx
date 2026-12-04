import { redirect } from "next/navigation";
import LoginForm from "@/components/LoginForm";
import { getSessionStudent } from "@/lib/auth";
import { getCollegeLogoPath } from "@/lib/students";

export const dynamic = "force-dynamic";

export default async function LoginPage() {
  const student = await getSessionStudent();
  if (student) {
    redirect("/results");
  }

  return <LoginForm logoUrl={getCollegeLogoPath()} />;
}

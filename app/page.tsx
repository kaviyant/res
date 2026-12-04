import { redirect } from "next/navigation";
import { getSessionStudent } from "@/lib/auth";

export default async function HomePage() {
  const student = await getSessionStudent();

  if (student) {
    redirect("/results");
  }

  redirect("/login");
}

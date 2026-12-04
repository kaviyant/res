import fs from "fs";
import path from "path";
import fallbackStudentsData from "@/data/students.json";

export interface SubjectResult {
  sno: number;
  sem: number;
  subjCode: string;
  subjectName: string;
  grade: string;
  result: "PASS" | "FAIL" | "RA" | string;
}

export interface StudentRecord {
  id: string;
  registerNo: string;
  dob: string;
  name: string;
  programme: string;
  batch: string;
  semester: number;
  examSession: string;
  avatar: string;
  results: SubjectResult[];
}

export type PublicStudent = Omit<StudentRecord, "dob">;

const STUDENTS_TXT_PATH = path.join(process.cwd(), "students.txt");

function resolveAvatarPath(rawAvatar: string): string {
  const clean = rawAvatar.trim() || "/assets/student1.png";
  try {
    const publicDir = path.join(process.cwd(), "public");
    const candidate = path.join(publicDir, clean.replace(/^\/+/, ""));

    if (fs.existsSync(candidate)) {
      return clean;
    }

    const parsed = path.parse(clean);
    for (const ext of [".png", ".jpg", ".jpeg", ".webp"]) {
      const altRel = `${parsed.dir}/${parsed.name}${ext}`;
      const altAbs = path.join(publicDir, altRel.replace(/^\/+/, ""));
      if (fs.existsSync(altAbs)) {
        return altRel;
      }
    }
  } catch {
    // On Cloudflare Workers (workerd), public assets are served via ASSETS binding
  }

  return clean;
}

export function getCollegeLogoPath(): string {
  return resolveAvatarPath("/assets/college-logo.jpeg");
}

function parseStudentsTxt(content: string): StudentRecord[] {
  const blocks = content
    .split(/^\s*---\s*$/m)
    .map((block) => block.trim())
    .filter(Boolean);

  const parsed: StudentRecord[] = [];

  for (const block of blocks) {
    const lines = block
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter((line) => line.length > 0 && !line.startsWith("#"));

    if (lines.length === 0) continue;

    const fields: Record<string, string> = {};
    const results: SubjectResult[] = [];
    let readingSubjects = false;

    for (const line of lines) {
      if (line.toLowerCase() === "subjects:") {
        readingSubjects = true;
        continue;
      }

      if (readingSubjects) {
        const parts = line.split("|").map((p) => p.trim());
        if (parts.length >= 6) {
          results.push({
            sno: Number(parts[0]) || results.length + 1,
            sem: Number(parts[1]) || Number(fields.semester) || 1,
            subjCode: parts[2],
            subjectName: parts[3],
            grade: parts[4],
            result: parts[5].toUpperCase(),
          });
        }
        continue;
      }

      const colonIndex = line.indexOf(":");
      if (colonIndex > 0) {
        const key = line.slice(0, colonIndex).trim().toLowerCase();
        const value = line.slice(colonIndex + 1).trim();
        fields[key] = value;
      }
    }

    if (fields.id && fields.registerno) {
      parsed.push({
        id: fields.id,
        registerNo: fields.registerno,
        dob: fields.dob || "",
        name: fields.name || "STUDENT",
        programme: fields.programme || "",
        batch: fields.batch || "",
        semester: Number(fields.semester) || 1,
        examSession: fields.examsession || "NOV / DEC 2026",
        avatar: resolveAvatarPath(
          fields.photo || fields.avatar || "/assets/student1.png"
        ),
        results,
      });
    }
  }

  return parsed;
}

export function loadStudents(): StudentRecord[] {
  try {
    if (fs.existsSync(STUDENTS_TXT_PATH)) {
      const content = fs.readFileSync(STUDENTS_TXT_PATH, "utf8");
      const parsed = parseStudentsTxt(content);
      if (parsed.length > 0) {
        return parsed;
      }
    }
  } catch {
    // Fall back to bundled JSON if students.txt is unreadable
  }

  return (fallbackStudentsData as StudentRecord[]).map((s) => ({
    ...s,
    avatar: resolveAvatarPath(s.avatar),
  }));
}

export function sanitizeStudent(student: StudentRecord): PublicStudent {
  const { dob: _dob, ...publicData } = student;
  return publicData;
}

export function findStudentByRollNumber(
  rollNumber: string
): StudentRecord | undefined {
  const normalized = rollNumber.trim().toLowerCase();
  if (!normalized) return undefined;

  return loadStudents().find(
    (s) => s.registerNo.toLowerCase() === normalized
  );
}

export function findStudentById(id: string): StudentRecord | undefined {
  return loadStudents().find((s) => s.id === id);
}

export function getPublicStudentById(id: string): PublicStudent | undefined {
  const student = findStudentById(id);
  return student ? sanitizeStudent(student) : undefined;
}

export function verifyStudentCredentials(
  rollNumber: string,
  dob: string
): PublicStudent | null {
  const student = findStudentByRollNumber(rollNumber);
  if (!student) return null;

  const expectedDob = student.dob.trim();
  const inputDob = dob.trim();
  if (!expectedDob || expectedDob !== inputDob) return null;

  return sanitizeStudent(student);
}

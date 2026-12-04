import React from "react";
import type { PublicStudent } from "@/lib/students";

interface StudentProfileProps {
  student: PublicStudent;
}

export default function StudentProfile({ student }: StudentProfileProps) {
  const fields = [
    { label: "Register No.", value: student.registerNo },
    { label: "Name", value: student.name },
    { label: "Programme", value: student.programme },
    { label: "Batch", value: student.batch },
    { label: "Semester", value: String(student.semester) },
  ];

  return (
    <div className="max-w-xs space-y-3.5">
      <div className="inline-block overflow-hidden rounded-[2px] border border-slate-200 bg-slate-50 shadow-xs">
        <img
          src={student.avatar}
          alt={student.name}
          className="h-[132px] w-[114px] object-cover"
        />
      </div>

      <dl className="space-y-3">
        {fields.map((field) => (
          <div key={field.label}>
            <dt className="text-[12px] font-normal text-slate-500">
              {field.label}
            </dt>
            <dd className="mt-0.5 text-[13px] font-semibold text-slate-700">
              {field.value}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

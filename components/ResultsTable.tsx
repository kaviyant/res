"use client";

import React, { useMemo, useState } from "react";
import { ArrowUpDown, Printer } from "lucide-react";
import type { SubjectResult } from "@/lib/students";

interface ResultsTableProps {
  results: SubjectResult[];
}

export default function ResultsTable({ results }: ResultsTableProps) {
  const [sortAsc, setSortAsc] = useState(true);

  const sortedResults = useMemo(() => {
    return [...results].sort((a, b) =>
      sortAsc ? a.sno - b.sno : b.sno - a.sno
    );
  }, [results, sortAsc]);

  function handlePrint() {
    window.print();
  }

  return (
    <div>
      {/* Print Button Row */}
      <div className="no-print mb-2 flex justify-end">
        <button
          type="button"
          onClick={handlePrint}
          title="Print Result"
          aria-label="Print Result"
          className="flex h-8 w-9 items-center justify-center rounded-[4px] bg-[#0284c7] text-white shadow-xs transition hover:bg-[#0369a1]"
        >
          <Printer className="h-4 w-4" />
        </button>
      </div>

      {/* Full Results Table across all screen sizes (desktop, mobile, and print) */}
      <div className="overflow-x-auto border border-slate-200">
        <table className="w-full min-w-[640px] border-collapse text-left">
          <thead>
            <tr className="print-table-header bg-gradient-to-r from-[#0284c7] via-[#0057b8] to-[#007a99] text-[12px] font-semibold text-white">
              <th className="w-[72px] border-r border-white/15 px-3 py-2.5">
                <button
                  type="button"
                  onClick={() => setSortAsc((prev) => !prev)}
                  className="inline-flex items-center gap-1 font-semibold text-white hover:opacity-90"
                  title="Toggle sort order"
                >
                  <span>S.No</span>
                  <ArrowUpDown className="h-3 w-3 opacity-85" />
                </button>
              </th>
              <th className="w-[64px] border-r border-white/15 px-3 py-2.5">
                Sem.
              </th>
              <th className="w-[110px] border-r border-white/15 px-3 py-2.5">
                Subj.Code
              </th>
              <th className="border-r border-white/15 px-3 py-2.5">
                Subject Name
              </th>
              <th className="w-[84px] border-r border-white/15 px-3 py-2.5">
                Grade
              </th>
              <th className="w-[110px] px-3 py-2.5 text-center">Result</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-200 bg-white text-[12.5px] text-slate-600">
            {sortedResults.length === 0 ? (
              <tr>
                <td
                  colSpan={6}
                  className="px-3 py-6 text-center text-xs text-slate-500"
                >
                  No subject results available for this semester.
                </td>
              </tr>
            ) : (
              sortedResults.map((row) => {
                const isPass = row.result.trim().toUpperCase() === "PASS";
                return (
                  <tr
                    key={row.subjCode}
                    className="transition-colors hover:bg-slate-50/80"
                  >
                    <td className="border-r border-slate-200/80 px-3 py-2">
                      {row.sno}
                    </td>
                    <td className="border-r border-slate-200/80 px-3 py-2">
                      {row.sem}
                    </td>
                    <td className="border-r border-slate-200/80 px-3 py-2 font-medium text-slate-700">
                      {row.subjCode}
                    </td>
                    <td className="border-r border-slate-200/80 px-3 py-2">
                      {row.subjectName}
                    </td>
                    <td
                      className={`border-r border-slate-200/80 px-3 py-2 font-medium ${
                        isPass ? "text-slate-700" : "font-bold text-red-600"
                      }`}
                    >
                      {row.grade}
                    </td>
                    <td className="px-3 py-2 text-center">
                      <span
                        className={`print-badge inline-flex min-w-[54px] items-center justify-center rounded-full px-3 py-0.5 text-[10.5px] font-bold uppercase tracking-wider text-white ${
                          isPass ? "bg-[#00b800]" : "bg-[#dc2626]"
                        }`}
                      >
                        {row.result}
                      </span>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

"use client";

import type { FilterType } from "@/lib/types";

interface Props {
  filter: FilterType;
  onChange: (f: FilterType) => void;
  counts: { total: number; reviewed: number; unreviewed: number };
}

const FILTERS: { label: string; value: FilterType; key: keyof Props["counts"] }[] = [
  { label: "All", value: "all", key: "total" },
  { label: "Unreviewed", value: "unreviewed", key: "unreviewed" },
  { label: "Reviewed", value: "reviewed", key: "reviewed" },
];

export default function FilterBar({ filter, onChange, counts }: Props) {
  return (
    <div className="flex items-center gap-2 flex-wrap">
      {FILTERS.map(({ label, value, key }) => (
        <button
          key={value}
          onClick={() => onChange(value)}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-colors
            ${filter === value
              ? "bg-purple-600 text-white"
              : "bg-slate-800 text-slate-400 hover:text-white border border-slate-700"
            }`}
        >
          {label}
          <span className={`text-xs px-1.5 py-0.5 rounded-md ${filter === value ? "bg-white/20" : "bg-slate-700"}`}>
            {counts[key]}
          </span>
        </button>
      ))}
    </div>
  );
}

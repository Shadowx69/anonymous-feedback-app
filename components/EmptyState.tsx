import type { FilterType } from "@/lib/types";

const CONFIG = {
  all: { emoji: "📭", title: "No feedback yet", desc: "Share the link to start collecting responses." },
  reviewed: { emoji: "✅", title: "No reviewed feedback", desc: "Feedback you mark as reviewed will appear here." },
  unreviewed: { emoji: "🎉", title: "All caught up!", desc: "No unreviewed feedback at the moment." },
};

export default function EmptyState({ filter }: { filter: FilterType }) {
  const { emoji, title, desc } = CONFIG[filter];
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <div className="text-5xl mb-4">{emoji}</div>
      <h3 className="text-white font-semibold mb-2">{title}</h3>
      <p className="text-slate-500 text-sm max-w-xs">{desc}</p>
    </div>
  );
}

"use client";

import { useState } from "react";
import type { Feedback } from "@/lib/types";

function timeAgo(dateStr: string) {
  const s = Math.floor((Date.now() - new Date(dateStr).getTime()) / 1000);
  if (s < 60) return "just now";
  if (s < 3600) return `${Math.floor(s / 60)}m ago`;
  if (s < 86400) return `${Math.floor(s / 3600)}h ago`;
  return `${Math.floor(s / 86400)}d ago`;
}

interface Props {
  feedback: Feedback;
  onToggleReviewed: (id: string, current: boolean) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
}

export default function FeedbackCard({ feedback, onToggleReviewed, onDelete }: Props) {
  const [toggling, setToggling] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [confirm, setConfirm] = useState(false);

  async function handleToggle() {
    setToggling(true);
    await onToggleReviewed(feedback.id, feedback.is_reviewed);
    setToggling(false);
  }

  async function handleDelete() {
    if (!confirm) {
      setConfirm(true);
      setTimeout(() => setConfirm(false), 3000);
      return;
    }
    setDeleting(true);
    await onDelete(feedback.id);
  }

  return (
    <div className={`group bg-slate-900 border rounded-xl p-5 transition-all ${feedback.is_reviewed ? "border-slate-800 opacity-60" : "border-slate-700"}`}>
      <div className="flex items-start gap-4">
        <button
          onClick={handleToggle}
          disabled={toggling}
          title={feedback.is_reviewed ? "Mark unreviewed" : "Mark reviewed"}
          className="mt-0.5 shrink-0 text-slate-500 hover:text-purple-400 transition-colors disabled:opacity-50"
        >
          {toggling ? (
            <span className="w-5 h-5 border-2 border-slate-600 border-t-purple-400 rounded-full animate-spin inline-block" />
          ) : feedback.is_reviewed ? (
            <span className="text-green-500 text-lg">✔</span>
          ) : (
            <span className="text-lg">○</span>
          )}
        </button>

        <div className="flex-1 min-w-0">
          <p className={`text-sm leading-relaxed ${feedback.is_reviewed ? "text-slate-500" : "text-slate-200"}`}>
            {feedback.message}
          </p>
          <div className="flex items-center gap-3 mt-3 text-xs text-slate-600">
            <span>{timeAgo(feedback.created_at)}</span>
            {feedback.is_reviewed && (
              <span className="text-green-600 bg-green-500/10 px-2 py-0.5 rounded-full border border-green-500/20">
                Reviewed
              </span>
            )}
          </div>
        </div>

        <button
          onClick={handleDelete}
          disabled={deleting}
          title={confirm ? "Click again to confirm delete" : "Delete"}
          className={`shrink-0 px-2 py-1 rounded-lg text-xs transition-all opacity-0 group-hover:opacity-100
            ${confirm ? "bg-red-500/20 text-red-400 opacity-100" : "text-slate-600 hover:text-red-400 hover:bg-red-500/10"}`}
        >
          {deleting ? "..." : confirm ? "Confirm?" : "🗑"}
        </button>
      </div>
    </div>
  );
}

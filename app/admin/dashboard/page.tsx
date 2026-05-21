"use client";

import { useState, useEffect, useCallback, useMemo } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import type { Feedback, FilterType } from "@/lib/types";
import FeedbackCard from "@/components/FeedbackCard";
import FilterBar from "@/components/FilterBar";
import LoadingSkeleton from "@/components/LoadingSkeleton";
import EmptyState from "@/components/EmptyState";

export default function AdminDashboard() {
  const router = useRouter();
  const supabase = useMemo(() => createClient(), []);
  const [feedback, setFeedback] = useState<Feedback[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<FilterType>("all");
  const [toast, setToast] = useState<{ text: string; type: "success" | "error" } | null>(null);

  const showToast = useCallback((text: string, type: "success" | "error") => {
    setToast({ text, type });
    setTimeout(() => setToast(null), 3000);
  }, []);

  useEffect(() => {
    supabase.auth.getUser().then(({ data: { user } }) => {
      if (!user) router.replace("/admin/login");
    });
  }, [supabase, router]);

  const fetchFeedback = useCallback(async () => {
    const { data, error } = await supabase
      .from("feedback")
      .select("*")
      .order("created_at", { ascending: false });
    if (error) { showToast("Failed to load feedback", "error"); return; }
    setFeedback(data || []);
    setLoading(false);
  }, [supabase, showToast]);

  useEffect(() => {
    fetchFeedback();

    const channel = supabase
      .channel("feedback_realtime")
      .on("postgres_changes", { event: "*", schema: "public", table: "feedback" }, (payload) => {
        if (payload.eventType === "INSERT") {
          setFeedback((prev) => [payload.new as Feedback, ...prev]);
          showToast("📬 New feedback received!", "success");
        } else if (payload.eventType === "UPDATE") {
          setFeedback((prev) =>
            prev.map((item) => (item.id === payload.new.id ? (payload.new as Feedback) : item))
          );
        } else if (payload.eventType === "DELETE") {
          setFeedback((prev) => prev.filter((item) => item.id !== (payload.old as Feedback).id));
        }
      })
      .subscribe();

    return () => { supabase.removeChannel(channel); };
  }, [fetchFeedback, supabase, showToast]);

  const handleToggleReviewed = useCallback(async (id: string, current: boolean) => {
    const { error } = await supabase.from("feedback").update({ is_reviewed: !current }).eq("id", id);
    if (error) { showToast("Update failed", "error"); return; }
    showToast(current ? "Marked as unreviewed" : "Marked as reviewed ✓", "success");
  }, [supabase, showToast]);

  const handleDelete = useCallback(async (id: string) => {
    const { error } = await supabase.from("feedback").delete().eq("id", id);
    if (error) { showToast("Delete failed", "error"); return; }
    showToast("Deleted", "success");
  }, [supabase, showToast]);

  const handleLogout = useCallback(async () => {
    await supabase.auth.signOut();
    router.push("/admin/login");
    router.refresh();
  }, [supabase, router]);

  const filtered = feedback.filter((item) => {
    if (filter === "reviewed") return item.is_reviewed;
    if (filter === "unreviewed") return !item.is_reviewed;
    return true;
  });

  const stats = {
    total: feedback.length,
    reviewed: feedback.filter((f) => f.is_reviewed).length,
    unreviewed: feedback.filter((f) => !f.is_reviewed).length,
  };

  return (
    <div className="min-h-screen bg-slate-950">
      {toast && (
        <div className={`fixed top-4 right-4 z-50 px-4 py-3 rounded-xl text-white text-sm font-medium shadow-lg
          ${toast.type === "success" ? "bg-green-600" : "bg-red-600"}`}>
          {toast.text}
        </div>
      )}

      <header className="border-b border-slate-800 bg-slate-900/80 sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-white font-bold text-lg">Feedback Dashboard</h1>
            <p className="text-slate-500 text-xs">Admin Panel · Live Updates</p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={fetchFeedback}
              className="px-3 py-2 text-slate-400 hover:text-white bg-slate-800 hover:bg-slate-700 rounded-lg text-sm transition-colors"
            >
              ↻ Refresh
            </button>
            <button
              onClick={handleLogout}
              className="px-3 py-2 text-slate-400 hover:text-red-400 bg-slate-800 hover:bg-red-400/10 rounded-lg text-sm transition-colors"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-4 py-8">
        <div className="grid grid-cols-3 gap-4 mb-8">
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 text-center">
            <div className="text-3xl font-bold text-blue-400">{stats.total}</div>
            <div className="text-slate-500 text-sm mt-1">Total</div>
          </div>
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 text-center">
            <div className="text-3xl font-bold text-green-400">{stats.reviewed}</div>
            <div className="text-slate-500 text-sm mt-1">Reviewed</div>
          </div>
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 text-center">
            <div className="text-3xl font-bold text-amber-400">{stats.unreviewed}</div>
            <div className="text-slate-500 text-sm mt-1">Unreviewed</div>
          </div>
        </div>

        <FilterBar filter={filter} onChange={setFilter} counts={stats} />

        <div className="mt-5 space-y-3">
          {loading ? (
            <LoadingSkeleton count={4} />
          ) : filtered.length === 0 ? (
            <EmptyState filter={filter} />
          ) : (
            filtered.map((item) => (
              <FeedbackCard
                key={item.id}
                feedback={item}
                onToggleReviewed={handleToggleReviewed}
                onDelete={handleDelete}
              />
            ))
          )}
        </div>
      </div>
    </div>
  );
}

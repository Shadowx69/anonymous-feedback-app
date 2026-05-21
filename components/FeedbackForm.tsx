"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

export default function FeedbackForm() {
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const supabase = createClient();

  const MIN = 5;
  const MAX = 2000;
  const valid = message.length >= MIN && message.length <= MAX;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!valid || loading) return;
    setLoading(true);
    setError("");
    const { error } = await supabase.from("feedback").insert({ message: message.trim() });
    setLoading(false);
    if (error) {
      setError("Failed to submit. Please try again.");
      return;
    }
    setSubmitted(true);
    setMessage("");
  }

  if (submitted) {
    return (
      <div className="bg-slate-900 border border-slate-700 rounded-2xl p-8 text-center">
        <div className="text-4xl mb-3">✅</div>
        <h2 className="text-xl font-semibold text-white mb-2">Thank You!</h2>
        <p className="text-slate-400 mb-6">Your feedback was submitted anonymously.</p>
        <button
          onClick={() => setSubmitted(false)}
          className="text-purple-400 hover:text-purple-300 text-sm font-medium"
        >
          Submit another →
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-slate-900 border border-slate-700 rounded-2xl p-6 shadow-xl">
      {error && (
        <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-sm px-4 py-3 rounded-xl mb-4">
          {error}
        </div>
      )}
      <label className="block text-sm font-medium text-slate-300 mb-2">Your Feedback</label>
      <textarea
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Write your honest feedback here..."
        rows={6}
        maxLength={MAX}
        className="w-full bg-slate-800 border border-slate-600 text-white placeholder-slate-500 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none"
      />
      <div className="flex justify-between mt-2 mb-4 text-xs text-slate-600">
        <span>{message.length < MIN && message.length > 0 ? `${MIN - message.length} more chars needed` : " "}</span>
        <span>{message.length}/{MAX}</span>
      </div>
      <button
        type="submit"
        disabled={!valid || loading}
        className="w-full flex items-center justify-center gap-2 bg-purple-600 hover:bg-purple-500 disabled:bg-slate-700 disabled:text-slate-500 text-white font-semibold py-3 rounded-xl transition-colors disabled:cursor-not-allowed"
      >
        {loading ? (
          <span className="flex items-center gap-2">
            <span className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin inline-block" />
            Submitting...
          </span>
        ) : (
          "Submit Anonymously"
        )}
      </button>
    </form>
  );
}

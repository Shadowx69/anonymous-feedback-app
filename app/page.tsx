import FeedbackForm from "@/components/FeedbackForm";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-linear-to-br from-slate-950 via-purple-950/30 to-slate-950 flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-lg">
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-purple-500/10 rounded-2xl mb-4 border border-purple-500/20">
            <svg className="w-8 h-8 text-purple-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            </svg>
          </div>
          <h1 className="text-4xl font-bold text-white mb-2">Anonymous Feedback</h1>
          <p className="text-slate-400">Your voice matters. Speak freely.</p>
        </div>
        <FeedbackForm />
        <p className="text-center text-slate-600 text-sm mt-6">100% anonymous · No login required</p>
        <div className="text-center mt-4">
          <a
            href="/admin/login"
            className="text-slate-700 hover:text-slate-500 text-xs transition-colors"
          >
            Admin Panel →
          </a>
        </div>
      </div>
    </main>
  );
}

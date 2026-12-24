import { ArrowRight, BarChart3, Check, FileText, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import Button from "../components/ui/Button";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white">
      <header className="border-b border-slate-100">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <Link to="/" className="flex items-center gap-2 font-semibold">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-600 text-white">
              <BarChart3 className="h-4 w-4" />
            </span>
            ResumeAI
          </Link>
          <div className="flex items-center gap-2">
            <Link to="/login">
              <Button variant="ghost">Log in</Button>
            </Link>
            <Link to="/register">
              <Button>Get started</Button>
            </Link>
          </div>
        </div>
      </header>

      <main>
        <section className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-20 lg:grid-cols-[1.1fr_0.9fr] lg:py-28">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-brand-100 bg-brand-50 px-3 py-1 text-sm font-medium text-brand-700">
              <Sparkles className="h-4 w-4" />
              Evidence-based resume insights
            </div>
            <h1 className="mt-6 max-w-2xl text-4xl font-semibold leading-tight tracking-tight text-slate-950 sm:text-6xl">
              Make every application count.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
              Compare your resume with a target role, uncover missing requirements,
              and turn your experience into a stronger professional story.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/register">
                <Button size="lg">
                  Analyze your resume
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link to="/dashboard">
                <Button variant="secondary" size="lg">
                  View dashboard
                </Button>
              </Link>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -inset-8 rounded-full bg-brand-100/50 blur-3xl" />
            <div className="relative rounded-2xl border border-slate-200 bg-white p-5 shadow-card">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
                    Compatibility
                  </p>
                  <p className="mt-1 font-semibold text-slate-900">Ready for analysis</p>
                </div>
                <div className="flex h-14 w-14 items-center justify-center rounded-full border-8 border-brand-100 text-sm font-bold text-brand-700">
                  --
                </div>
              </div>
              <div className="mt-5 space-y-3">
                {["Skills match", "Experience relevance", "Education relevance"].map(
                  (item) => (
                    <div key={item} className="rounded-lg bg-slate-50 p-3">
                      <div className="flex items-center justify-between text-sm">
                        <span className="font-medium text-slate-700">{item}</span>
                        <span className="text-slate-400">Pending</span>
                      </div>
                    </div>
                  ),
                )}
              </div>
            </div>
          </div>
        </section>

        <section className="border-y border-slate-100 bg-slate-50/70">
          <div className="mx-auto max-w-6xl px-6 py-16">
            <p className="text-sm font-semibold uppercase tracking-wider text-brand-600">
              Features
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950">
              A clearer picture of your fit
            </h2>
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {[
                ["Job match", "See where your evidence aligns with target-role requirements."],
                ["Keyword gaps", "Identify missing skills and terminology worth addressing honestly."],
                ["Professional summary", "Generate a concise summary grounded in your experience."],
              ].map(([title, copy]) => (
                <div key={title} className="rounded-xl border border-slate-200 bg-white p-5">
                  <Check className="h-5 w-5 text-brand-600" />
                  <h3 className="mt-4 font-semibold text-slate-900">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-500">{copy}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-6 py-16">
          <div className="rounded-2xl bg-slate-950 px-6 py-10 text-white sm:px-10">
            <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <div>
                <div className="flex items-center gap-2 text-brand-300">
                  <FileText className="h-5 w-5" />
                  <span className="text-sm font-semibold">From resume to insight</span>
                </div>
                <h2 className="mt-3 text-2xl font-semibold">Three steps. One stronger application.</h2>
              </div>
              <Link to="/analyze">
                <Button size="lg" className="bg-white text-slate-950 hover:bg-slate-100">
                  Start an analysis
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

import Link from "next/link";
import {
  Zap,
  TrendingUp,
  Users,
  Lightbulb,
  ShieldCheck,
  BarChart3,
  ArrowRight,
  CheckCircle,
} from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import Header from "@/components/Header";

const FEATURES = [
  {
    icon: TrendingUp,
    title: "Market Analysis",
    desc: "Evaluate total addressable market, growth trends, and timing.",
  },
  {
    icon: Users,
    title: "Competition Scan",
    desc: "Identify competitors, gaps, and differentiation opportunities.",
  },
  {
    icon: Lightbulb,
    title: "Innovation Score",
    desc: "How novel is your approach vs existing solutions?",
  },
  {
    icon: BarChart3,
    title: "Revenue Potential",
    desc: "Model monetization paths, pricing, and profitability signals.",
  },
  {
    icon: ShieldCheck,
    title: "Risk Assessment",
    desc: "Surface regulatory, technical, and market risks early.",
  },
  {
    icon: Zap,
    title: "Instant Results",
    desc: "Full analysis in under 30 seconds. No waiting, no fluff.",
  },
];

const HOW_IT_WORKS = [
  {
    step: "01",
    title: "Describe your idea",
    desc: "Write your startup concept in plain language. No deck needed.",
  },
  {
    step: "02",
    title: "AI runs analysis",
    desc: "GPT-4 evaluates 6 key dimensions and cross-references market data.",
  },
  {
    step: "03",
    title: "Get actionable insights",
    desc: "Receive a scored report with next steps you can act on today.",
  },
];

export default async function LandingPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <div className="min-h-screen bg-[#08080f] text-white">
      <Header userEmail={user?.email} />

      {/* Hero */}
      <section className="pt-32 pb-24 px-6 text-center relative overflow-hidden">
        {/* Glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-violet-600/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-violet-500/30 bg-violet-500/10 text-violet-300 text-sm mb-6">
            <Zap size={12} />
            Powered by GPT-4o
          </div>

          <h1 className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight">
            Validate your startup
            <br />
            <span className="bg-gradient-to-r from-violet-400 to-purple-400 bg-clip-text text-transparent">
              idea in 30 seconds
            </span>
          </h1>

          <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            Stop guessing. Get AI-powered analysis across market size,
            competition, feasibility, revenue, and risk — before you spend a
            single dollar.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href={user ? "/validate" : "/auth/login"}
              className="flex items-center justify-center gap-2 px-8 py-3.5 bg-gradient-to-r from-violet-600 to-purple-600 text-white rounded-xl text-base font-semibold hover:opacity-90 transition-opacity"
            >
              Validate my idea <ArrowRight size={18} />
            </Link>
            <Link
              href={user ? "/dashboard" : "/auth/login"}
              className="flex items-center justify-center gap-2 px-8 py-3.5 border border-[#1e1e2e] text-slate-300 rounded-xl text-base hover:border-violet-500/50 hover:text-white transition-colors"
            >
              {user ? "Dashboard" : "Sign in"}
            </Link>
          </div>

          <div className="flex items-center justify-center gap-6 mt-8 text-sm text-slate-500">
            {["Free to start", "No credit card", "Results in 30s"].map(
              (item) => (
                <span key={item} className="flex items-center gap-1.5">
                  <CheckCircle size={13} className="text-green-500" />
                  {item}
                </span>
              ),
            )}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 px-6 border-t border-[#1e1e2e]">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl font-bold text-center mb-12">How it works</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {HOW_IT_WORKS.map(({ step, title, desc }) => (
              <div key={step} className="relative">
                <div className="text-6xl font-black text-[#1e1e2e] mb-3">
                  {step}
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">
                  {title}
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-6 border-t border-[#1e1e2e]">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl font-bold text-center mb-3">
            Everything you need to validate faster
          </h2>
          <p className="text-slate-400 text-center mb-12">
            6 dimensions scored, summarized, and prioritized for action.
          </p>
          <div className="grid md:grid-cols-3 gap-4">
            {FEATURES.map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="bg-[#0f0f1a] border border-[#1e1e2e] rounded-xl p-5 hover:border-violet-500/30 transition-colors"
              >
                <div className="w-9 h-9 rounded-lg bg-violet-500/10 flex items-center justify-center mb-3">
                  <Icon size={18} className="text-violet-400" />
                </div>
                <h3 className="font-semibold text-white mb-1">{title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 border-t border-[#1e1e2e]">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">
            Ready to validate your idea?
          </h2>
          <p className="text-slate-400 mb-8">
            Join founders who validate before they build.
          </p>
          <Link
            href={user ? "/dashboard" : "/auth/signup"}
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-gradient-to-r from-violet-600 to-purple-600 text-white rounded-xl text-base font-semibold hover:opacity-90 transition-opacity"
          >
            Get started free <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      <footer className="border-t border-[#1e1e2e] py-8 px-6 text-center text-slate-600 text-sm">
        © 2026 IdeaCheck. Built with Next.js + OpenAI.
      </footer>
    </div>
  );
}

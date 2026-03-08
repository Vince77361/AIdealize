import { redirect } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import Header from "@/components/Header";
import IdeaCard from "@/components/IdeaCard";
import { Plus, BarChart3, Zap, TrendingUp } from "lucide-react";
import type { Idea } from "@/types";

export default async function DashboardPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/auth/login");

  const { data: ideas } = await supabase
    .from("ideas")
    .select("*")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });

  const allIdeas: Idea[] = ideas ?? [];
  const totalValidations = allIdeas.length;
  const scored = allIdeas.filter((i) => i.overall_score !== null);
  const avgScore =
    scored.length > 0
      ? Math.round(
          scored.reduce((sum, i) => sum + (i.overall_score ?? 0), 0) /
            scored.length,
        )
      : 0;
  const bestIdea = scored.sort(
    (a, b) => (b.overall_score ?? 0) - (a.overall_score ?? 0),
  )[0];

  const STATS = [
    {
      label: "Total Validations",
      value: totalValidations,
      icon: Zap,
      color: "text-violet-400",
    },
    {
      label: "Average Score",
      value: avgScore || "—",
      icon: BarChart3,
      color: "text-blue-400",
    },
    {
      label: "Best Score",
      value: bestIdea?.overall_score ?? "—",
      icon: TrendingUp,
      color: "text-green-400",
    },
  ];

  return (
    <div className="min-h-screen bg-[#08080f]">
      <Header userEmail={user.email} />

      <main className="pt-24 pb-16 px-6 max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-white">Dashboard</h1>
            <p className="text-slate-400 text-sm mt-0.5">
              Your validation history
            </p>
          </div>
          <Link
            href="/validate"
            className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-violet-600 to-purple-600 text-white rounded-xl text-sm font-medium hover:opacity-90 transition-opacity"
          >
            <Plus size={16} />
            New Validation
          </Link>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-10">
          {STATS.map(({ label, value, icon: Icon, color }) => (
            <div
              key={label}
              className="bg-[#0f0f1a] border border-[#1e1e2e] rounded-xl p-5"
            >
              <div className="flex items-center gap-2 mb-3">
                <Icon size={16} className={color} />
                <span className="text-xs text-slate-500">{label}</span>
              </div>
              <span className="text-3xl font-bold text-white">{value}</span>
            </div>
          ))}
        </div>

        {/* Ideas Grid */}
        {allIdeas.length === 0 ? (
          <div className="text-center py-20 border border-dashed border-[#1e1e2e] rounded-2xl">
            <div className="w-14 h-14 rounded-2xl bg-violet-500/10 flex items-center justify-center mx-auto mb-4">
              <Zap size={24} className="text-violet-400" />
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">
              No validations yet
            </h3>
            <p className="text-slate-400 text-sm mb-6">
              Run your first AI analysis on a startup idea.
            </p>
            <Link
              href="/validate"
              className="inline-flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-violet-600 to-purple-600 text-white rounded-xl text-sm font-medium hover:opacity-90 transition-opacity"
            >
              <Plus size={16} />
              Validate an idea
            </Link>
          </div>
        ) : (
          <>
            <h2 className="text-sm font-medium text-slate-400 mb-4">
              {allIdeas.length} idea{allIdeas.length !== 1 ? "s" : ""} validated
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {allIdeas.map((idea, i) => (
                <IdeaCard key={idea.id} idea={idea} index={i} />
              ))}
            </div>
          </>
        )}
      </main>
    </div>
  );
}

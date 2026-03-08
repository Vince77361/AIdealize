"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { Loader2, Zap, ArrowLeft } from "lucide-react"
import Link from "next/link"
import Header from "@/components/Header"
import ValidationResult from "@/components/ValidationResult"
import type { ValidationResult as ValidationResultType } from "@/types"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"

const BUDGET_OPTIONS = [
  'Under $10K',
  '$10K – $50K',
  '$50K – $200K',
  '$200K – $1M',
  '$1M+',
  'Not sure yet',
]

type Phase = 'form' | 'loading' | 'result'

export default function ValidatePage() {
  const router = useRouter()

  const [phase, setPhase] = useState<Phase>('form')
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [targetMarket, setTargetMarket] = useState('')
  const [budgetRange, setBudgetRange] = useState('')
  const [error, setError] = useState('')
  const [result, setResult] = useState<ValidationResultType | null>(null)
  const [ideaId, setIdeaId] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim() || !description.trim()) return

    setPhase('loading')
    setError('')

    try {
      const res = await fetch('/api/validate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, description, target_market: targetMarket, budget_range: budgetRange }),
      })

      const json = await res.json()

      if (!json.success) {
        setError(json.error || 'Something went wrong.')
        setPhase('form')
        return
      }

      setResult(json.data.result)
      setIdeaId(json.data.id)
      setPhase('result')
    } catch {
      setError('Network error. Please try again.')
      setPhase('form')
    }
  }

  const reset = () => {
    setPhase('form')
    setTitle('')
    setDescription('')
    setTargetMarket('')
    setBudgetRange('')
    setResult(null)
    setError('')
  }

  return (
    <div className="min-h-screen bg-[#08080f]">
      <Header />

      <main className="pt-24 pb-16 px-6 max-w-3xl mx-auto">
        <div className="mb-6">
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-1.5 text-sm text-slate-400 hover:text-white transition-colors mb-4"
          >
            <ArrowLeft size={14} /> Dashboard
          </Link>
          <h1 className="text-2xl font-bold text-white">Validate Startup Idea</h1>
          <p className="text-slate-400 text-sm mt-1">
            Describe your idea and get AI-powered analysis across 6 dimensions.
          </p>
        </div>

        <AnimatePresence mode="wait">
          {phase === 'form' && (
            <motion.form
              key="form"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              onSubmit={handleSubmit}
              className="bg-[#0f0f1a] border border-[#1e1e2e] rounded-2xl p-6 space-y-5"
            >
              {error && (
                <div className="px-4 py-3 bg-red-500/10 border border-red-500/30 text-red-400 rounded-xl text-sm">
                  {error}
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1.5">
                  Idea Name <span className="text-red-400">*</span>
                </label>
                <Input
                  type="text"
                  value={title}
                  onChange={e => setTitle(e.target.value)}
                  placeholder="e.g. AI-powered meal planning for busy parents"
                  required
                  maxLength={120}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1.5">
                  Describe your idea <span className="text-red-400">*</span>
                </label>
                <Textarea
                  value={description}
                  onChange={e => setDescription(e.target.value)}
                  placeholder="What problem does it solve? How does it work? Who are the customers? What's your unfair advantage?"
                  required
                  rows={5}
                  minLength={50}
                />
                <p className="text-xs text-slate-600 mt-1">More detail = better analysis. Aim for 2–5 sentences.</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1.5">
                    Target Market <span className="text-slate-600 font-normal">(optional)</span>
                  </label>
                  <Input
                    type="text"
                    value={targetMarket}
                    onChange={e => setTargetMarket(e.target.value)}
                    placeholder="e.g. US parents aged 28–45"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1.5">
                    Initial Budget <span className="text-slate-600 font-normal">(optional)</span>
                  </label>
                  <select
                    value={budgetRange}
                    onChange={e => setBudgetRange(e.target.value)}
                    className="w-full px-4 py-2.5 bg-[#08080f] border border-[#1e1e2e] rounded-xl text-white text-sm focus:outline-none focus:border-violet-500 transition-colors appearance-none cursor-pointer"
                  >
                    <option value="">Select range</option>
                    {BUDGET_OPTIONS.map(opt => (
                      <option key={opt} value={opt}>{opt}</option>
                    ))}
                  </select>
                </div>
              </div>

              <Button
                type="submit"
                disabled={!title.trim() || !description.trim() || description.length < 50}
                fullWidth
              >
                <Zap size={16} />
                Analyze with AI
              </Button>
            </motion.form>
          )}

          {phase === 'loading' && (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center py-32 gap-6"
            >
              <div className="relative">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-violet-600 to-purple-600 flex items-center justify-center">
                  <Zap size={28} className="text-white" />
                </div>
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-violet-600 to-purple-600 animate-ping opacity-30" />
              </div>
              <div className="text-center">
                <h3 className="text-lg font-semibold text-white mb-1">Analyzing your idea...</h3>
                <p className="text-slate-400 text-sm">Running 6-dimension AI analysis. This takes ~15 seconds.</p>
              </div>
              <Loader2 size={20} className="text-violet-400 animate-spin" />
            </motion.div>
          )}

          {phase === 'result' && result && (
            <motion.div
              key="result"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <ValidationResult result={result} title={title} ideaId={ideaId} />
              <button
                onClick={reset}
                className="mt-4 text-sm text-slate-500 hover:text-slate-300 transition-colors"
              >
                ← Validate another idea
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  )
}

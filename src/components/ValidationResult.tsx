'use client'

import * as Tabs from '@radix-ui/react-tabs'
import { motion } from 'framer-motion'
import {
  TrendingUp, Users, Wrench, DollarSign, Lightbulb, ShieldAlert,
  CheckCircle, AlertTriangle, XCircle, ArrowRight, Bookmark
} from 'lucide-react'
import ScoreCircle from './ScoreCircle'
import DimensionCard from './DimensionCard'
import type { ValidationResult as ValidationResultType } from '@/types'
import { useRouter } from 'next/navigation'

interface Props {
  result: ValidationResultType
  title: string
  ideaId: string
}

const DIMENSION_META = [
  { key: 'market_size', label: 'Market Size', icon: TrendingUp },
  { key: 'competition', label: 'Competition', icon: Users },
  { key: 'feasibility', label: 'Feasibility', icon: Wrench },
  { key: 'revenue_potential', label: 'Revenue', icon: DollarSign },
  { key: 'innovation', label: 'Innovation', icon: Lightbulb },
  { key: 'risk', label: 'Risk', icon: ShieldAlert },
] as const

const RECOMMENDATION_CONFIG = {
  proceed: { label: 'Proceed', icon: CheckCircle, classes: 'bg-green-500/10 text-green-400 border-green-500/30' },
  pivot: { label: 'Consider Pivoting', icon: AlertTriangle, classes: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/30' },
  abandon: { label: 'Abandon', icon: XCircle, classes: 'bg-red-500/10 text-red-400 border-red-500/30' },
}

export default function ValidationResult({ result, title }: Props) {
  const router = useRouter()
  const rec = RECOMMENDATION_CONFIG[result.recommendation]
  const RecIcon = rec.icon

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      {/* Overview */}
      <div className="bg-[#0f0f1a] border border-[#1e1e2e] rounded-2xl p-6">
        <div className="flex flex-col md:flex-row gap-6 items-start">
          <div className="flex flex-col items-center gap-3">
            <ScoreCircle score={result.overall_score} />
            <span className="text-xs text-slate-400 font-medium">Overall Score</span>
          </div>

          <div className="flex-1 space-y-4">
            <div>
              <h2 className="text-xl font-bold text-white mb-1">{title}</h2>
              <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-sm font-medium ${rec.classes}`}>
                <RecIcon size={14} />
                {rec.label}
              </div>
            </div>
            <p className="text-slate-300 text-sm leading-relaxed">{result.summary}</p>

            {/* Mini dimension scores */}
            <div className="grid grid-cols-3 gap-2">
              {DIMENSION_META.map(({ key, label, icon: Icon }) => {
                const dim = result.dimensions[key]
                const color = dim.score >= 70 ? 'text-green-400' : dim.score >= 40 ? 'text-yellow-400' : 'text-red-400'
                return (
                  <div key={key} className="bg-[#08080f] rounded-lg p-2.5 flex flex-col gap-1">
                    <div className="flex items-center gap-1.5">
                      <Icon size={11} className="text-slate-500" />
                      <span className="text-xs text-slate-500">{label}</span>
                    </div>
                    <span className={`text-base font-bold ${color}`}>{dim.score}</span>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Dimension Deep Dives */}
      <div>
        <h3 className="text-base font-semibold text-slate-200 mb-3">Dimension Analysis</h3>
        <Tabs.Root defaultValue="market_size">
          <Tabs.List className="flex gap-1 bg-[#0f0f1a] border border-[#1e1e2e] rounded-xl p-1 mb-4 overflow-x-auto">
            {DIMENSION_META.map(({ key, label, icon: Icon }) => (
              <Tabs.Trigger
                key={key}
                value={key}
                className="flex items-center gap-1.5 px-3 py-2 text-xs rounded-lg text-slate-400 whitespace-nowrap
                  data-[state=active]:bg-violet-600 data-[state=active]:text-white
                  hover:text-white transition-colors outline-none flex-shrink-0"
              >
                <Icon size={12} />
                {label}
              </Tabs.Trigger>
            ))}
          </Tabs.List>

          {DIMENSION_META.map(({ key }, idx) => (
            <Tabs.Content key={key} value={key}>
              <DimensionCard
                name={key}
                data={result.dimensions[key]}
                index={idx}
              />
            </Tabs.Content>
          ))}
        </Tabs.Root>
      </div>

      {/* Insights & Next Steps */}
      <div className="grid md:grid-cols-2 gap-4">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-[#0f0f1a] border border-[#1e1e2e] rounded-xl p-5"
        >
          <h3 className="text-sm font-semibold text-slate-200 mb-3 flex items-center gap-2">
            <Lightbulb size={14} className="text-yellow-400" />
            Key Insights
          </h3>
          <ul className="space-y-2">
            {result.key_insights.map((insight, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-slate-400">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-violet-500 flex-shrink-0" />
                {insight}
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-[#0f0f1a] border border-[#1e1e2e] rounded-xl p-5"
        >
          <h3 className="text-sm font-semibold text-slate-200 mb-3 flex items-center gap-2">
            <ArrowRight size={14} className="text-green-400" />
            Next Steps
          </h3>
          <ol className="space-y-2">
            {result.next_steps.map((step, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-slate-400">
                <span className="flex-shrink-0 w-5 h-5 rounded-full bg-green-500/10 text-green-400 text-xs flex items-center justify-center font-bold">
                  {i + 1}
                </span>
                {step}
              </li>
            ))}
          </ol>
        </motion.div>
      </div>

      {/* Actions */}
      <div className="flex gap-3 justify-end">
        <button
          onClick={() => router.push('/validate')}
          className="flex items-center gap-2 px-5 py-2.5 text-sm bg-[#0f0f1a] border border-[#1e1e2e] text-slate-300 rounded-xl hover:border-violet-500/50 hover:text-white transition-colors"
        >
          Validate another
        </button>
        <button
          onClick={() => router.push('/dashboard')}
          className="flex items-center gap-2 px-5 py-2.5 text-sm bg-gradient-to-r from-violet-600 to-purple-600 text-white rounded-xl hover:opacity-90 transition-opacity font-medium"
        >
          <Bookmark size={14} />
          View Dashboard
        </button>
      </div>
    </motion.div>
  )
}

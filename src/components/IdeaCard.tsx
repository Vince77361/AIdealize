'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { CheckCircle, AlertTriangle, XCircle, ArrowUpRight } from 'lucide-react'
import type { Idea } from '@/types'

interface IdeaCardProps {
  idea: Idea
  index: number
}

const REC_CONFIG = {
  proceed: { icon: CheckCircle, color: 'text-green-400', bg: 'bg-green-500/10', label: 'Proceed' },
  pivot: { icon: AlertTriangle, color: 'text-yellow-400', bg: 'bg-yellow-500/10', label: 'Pivot' },
  abandon: { icon: XCircle, color: 'text-red-400', bg: 'bg-red-500/10', label: 'Abandon' },
}

export default function IdeaCard({ idea, index }: IdeaCardProps) {
  const rec = idea.recommendation ? REC_CONFIG[idea.recommendation as keyof typeof REC_CONFIG] : null
  const RecIcon = rec?.icon
  const scoreColor =
    (idea.overall_score ?? 0) >= 70
      ? 'text-green-400'
      : (idea.overall_score ?? 0) >= 40
        ? 'text-yellow-400'
        : 'text-red-400'

  const date = new Date(idea.created_at).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      className="bg-[#0f0f1a] border border-[#1e1e2e] rounded-xl p-5 hover:border-violet-500/30 transition-colors group"
    >
      <div className="flex items-start justify-between gap-3 mb-3">
        <h3 className="text-sm font-semibold text-white leading-tight line-clamp-2 flex-1">
          {idea.title}
        </h3>
        {idea.overall_score !== null && (
          <span className={`text-2xl font-bold flex-shrink-0 ${scoreColor}`}>
            {idea.overall_score}
          </span>
        )}
      </div>

      <p className="text-xs text-slate-500 line-clamp-2 mb-4">{idea.description}</p>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          {rec && RecIcon && (
            <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs ${rec.bg} ${rec.color}`}>
              <RecIcon size={10} />
              {rec.label}
            </span>
          )}
          <span className="text-xs text-slate-600">{date}</span>
        </div>

        <Link
          href={`/dashboard/${idea.id}`}
          className="flex items-center gap-1 text-xs text-violet-400 opacity-0 group-hover:opacity-100 transition-opacity"
        >
          View <ArrowUpRight size={11} />
        </Link>
      </div>
    </motion.div>
  )
}

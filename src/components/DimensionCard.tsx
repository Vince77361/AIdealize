'use client'

import * as Progress from '@radix-ui/react-progress'
import { CheckCircle, XCircle } from 'lucide-react'
import { motion } from 'framer-motion'
import type { DimensionResult } from '@/types'

interface DimensionCardProps {
  name: string
  data: DimensionResult
  index: number
}

export default function DimensionCard({ name, data, index }: DimensionCardProps) {
  const color = data.score >= 70 ? 'bg-green-500' : data.score >= 40 ? 'bg-yellow-500' : 'bg-red-500'
  const textColor = data.score >= 70 ? 'text-green-400' : data.score >= 40 ? 'text-yellow-400' : 'text-red-400'

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08 }}
      className="bg-[#0f0f1a] border border-[#1e1e2e] rounded-xl p-5"
    >
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-semibold text-slate-200 capitalize">{name.replace('_', ' ')}</h3>
        <span className={`text-lg font-bold ${textColor}`}>{data.score}</span>
      </div>

      <Progress.Root
        className="relative overflow-hidden bg-[#1e1e2e] rounded-full h-1.5 mb-4"
        value={data.score}
      >
        <Progress.Indicator
          className={`h-full rounded-full transition-all duration-700 ${color}`}
          style={{ transform: `translateX(-${100 - data.score}%)` }}
        />
      </Progress.Root>

      <p className="text-xs text-slate-400 mb-4 leading-relaxed">{data.analysis}</p>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <p className="text-xs text-green-400 font-medium mb-1.5 flex items-center gap-1">
            <CheckCircle size={11} /> Strengths
          </p>
          <ul className="space-y-1">
            {data.strengths.map((s, i) => (
              <li key={i} className="text-xs text-slate-400 pl-2 border-l border-green-500/30">
                {s}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-xs text-red-400 font-medium mb-1.5 flex items-center gap-1">
            <XCircle size={11} /> Weaknesses
          </p>
          <ul className="space-y-1">
            {data.weaknesses.map((w, i) => (
              <li key={i} className="text-xs text-slate-400 pl-2 border-l border-red-500/30">
                {w}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </motion.div>
  )
}

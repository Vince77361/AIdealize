'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'

interface ScoreCircleProps {
  score: number
  size?: number
}

export default function ScoreCircle({ score, size = 160 }: ScoreCircleProps) {
  const numberRef = useRef<HTMLSpanElement>(null)

  const color = score >= 70 ? '#22c55e' : score >= 40 ? '#eab308' : '#ef4444'
  const radius = size / 2 - 14
  const circumference = 2 * Math.PI * radius
  const strokeDashoffset = circumference - (score / 100) * circumference

  useEffect(() => {
    if (!numberRef.current) return
    gsap.fromTo(
      numberRef.current,
      { textContent: 0 },
      {
        textContent: score,
        duration: 1.5,
        ease: 'power2.out',
        snap: { textContent: 1 },
        onUpdate() {
          if (numberRef.current) {
            numberRef.current.textContent = Math.round(Number(numberRef.current.textContent)).toString()
          }
        },
      }
    )
  }, [score])

  return (
    <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className="rotate-[-90deg]"
      >
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="#1e1e2e"
          strokeWidth="10"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          style={{ transition: 'stroke-dashoffset 1.5s cubic-bezier(0.4, 0, 0.2, 1)' }}
        />
      </svg>
      <div className="absolute flex flex-col items-center">
        <span ref={numberRef} className="text-4xl font-bold text-white">0</span>
        <span className="text-xs text-slate-400 mt-0.5">/ 100</span>
      </div>
    </div>
  )
}

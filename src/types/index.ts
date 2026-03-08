export interface DimensionResult {
  score: number
  analysis: string
  strengths: string[]
  weaknesses: string[]
}

export interface ValidationResult {
  overall_score: number
  summary: string
  recommendation: 'proceed' | 'pivot' | 'abandon'
  dimensions: {
    market_size: DimensionResult
    competition: DimensionResult
    feasibility: DimensionResult
    revenue_potential: DimensionResult
    innovation: DimensionResult
    risk: DimensionResult
  }
  key_insights: string[]
  next_steps: string[]
}

export interface Idea {
  id: string
  user_id: string
  title: string
  description: string
  target_market: string | null
  budget_range: string | null
  result: ValidationResult | null
  overall_score: number | null
  recommendation: string | null
  created_at: string
}

export interface ApiResponse<T = unknown> {
  success: boolean
  data?: T
  error?: string
}

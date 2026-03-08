import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import type { ApiResponse, Idea } from '@/types'

export async function GET(): Promise<NextResponse<ApiResponse<{ ideas: Idea[]; total_validations: number; avg_score: number }>>> {
  try {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 })
    }

    const { data: ideas, error } = await supabase
      .from('ideas')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false })

    if (error) {
      return NextResponse.json({ success: false, error: 'Failed to fetch ideas' }, { status: 500 })
    }

    const total_validations = ideas.length
    const scored = ideas.filter(i => i.overall_score !== null)
    const avg_score = scored.length > 0
      ? Math.round(scored.reduce((sum, i) => sum + i.overall_score, 0) / scored.length)
      : 0

    return NextResponse.json({ success: true, data: { ideas, total_validations, avg_score } })
  } catch {
    return NextResponse.json({ success: false, error: 'Internal server error' }, { status: 500 })
  }
}

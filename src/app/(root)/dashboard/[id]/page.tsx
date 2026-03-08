import { redirect, notFound } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import Header from '@/components/Header'
import ValidationResult from '@/components/ValidationResult'
import { ArrowLeft } from 'lucide-react'

export default async function IdeaDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) redirect('/auth/login')

  const { data: idea } = await supabase
    .from('ideas')
    .select('*')
    .eq('id', id)
    .eq('user_id', user.id)
    .single()

  if (!idea || !idea.result) notFound()

  return (
    <div className="min-h-screen bg-[#08080f]">
      <Header userEmail={user.email} />
      <main className="pt-24 pb-16 px-6 max-w-3xl mx-auto">
        <Link
          href="/dashboard"
          className="inline-flex items-center gap-1.5 text-sm text-slate-400 hover:text-white transition-colors mb-6"
        >
          <ArrowLeft size={14} /> Back to Dashboard
        </Link>
        <ValidationResult result={idea.result} title={idea.title} ideaId={idea.id} />
      </main>
    </div>
  )
}

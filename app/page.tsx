import { Suspense } from 'react'
import { createClient } from '@/lib/supabase/server'
import AuthButton from './auth-button'

async function Account() {
  const supabase = await createClient()
  const { data } = await supabase.auth.getClaims()
  const email = data?.claims.email
  return (
    <>
      {email && <p>Signed in as {email}</p>}
      <AuthButton signedIn={!!email} />
    </>
  )
}

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4">
      <h1 className="text-3xl font-bold">Share It</h1>
      <Suspense fallback={<p>Loading…</p>}>
        <Account />
      </Suspense>
    </main>
  )
}
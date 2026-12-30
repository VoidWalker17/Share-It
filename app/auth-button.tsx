'use client'
import { createClient } from '@/lib/supabase/client'

export default function AuthButton({ signedIn }: { signedIn: boolean }) {
  async function handleClick() {
    const supabase = createClient()
    if (signedIn) {
      await supabase.auth.signOut()
      window.location.reload()
    } else {
      await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: { redirectTo: `${window.location.origin}/auth/callback` },
      })
    }
  }
  return (
    <button onClick={handleClick} className="rounded border px-4 py-2">
      {signedIn ? 'Sign out' : 'Sign in with Google'}
    </button>
  )
}
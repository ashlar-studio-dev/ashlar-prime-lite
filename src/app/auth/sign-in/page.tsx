'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { ArrowLeft, Lock, Mail } from 'lucide-react'
import { Button, Card, Input, useToast } from '@/components/ui'

export default function LiteSignInPage() {
  const router = useRouter()
  const { toast } = useToast()
  const [email, setEmail] = useState('demo@ashlar.io')
  const [password, setPassword] = useState('••••••••••')

  return (
    <div className="grid min-h-screen bg-[var(--ap-canvas)] lg:grid-cols-2">
      <div
        className="hidden flex-col justify-between p-10 text-white lg:flex"
        style={{ background: 'linear-gradient(145deg, #0b1120 0%, #172554 55%, #4f46e5 100%)' }}
      >
        <span className="text-lg font-bold">Ashlar Prime Lite</span>
        <div className="max-w-md space-y-3">
          <h1 className="text-3xl font-bold leading-tight">Clean Next.js 15 &amp; Tailwind v4 Auth</h1>
          <p className="text-sm text-slate-300">
            Wire directly to Supabase Auth, Clerk, NextAuth, or your own backend.
          </p>
        </div>
        <p className="text-xs text-slate-400">MIT Licensed · Ashlar Studio</p>
      </div>

      <div className="flex flex-col justify-between p-6 sm:p-10">
        <Link href="/" className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--ap-text-secondary)] hover:text-[var(--ap-primary)]">
          <ArrowLeft className="h-3.5 w-3.5" /> Back to Dashboard
        </Link>
        <Card padded className="mx-auto w-full max-w-md space-y-5 p-6 sm:p-8">
          <div>
            <h2 className="text-xl font-bold">Sign in</h2>
            <p className="mt-1 text-xs text-[var(--ap-text-muted)]">Demo sign-in flow included in Lite.</p>
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault()
              toast({ title: 'Signed in!', tone: 'success' })
              router.push('/')
            }}
            className="space-y-4"
          >
            <Input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} icon={<Mail className="h-3.5 w-3.5" />} />
            <Input required type="password" value={password} onChange={(e) => setPassword(e.target.value)} icon={<Lock className="h-3.5 w-3.5" />} />
            <Button variant="primary" size="lg" type="submit" className="w-full">
              Sign In
            </Button>
          </form>
        </Card>
        <div />
      </div>
    </div>
  )
}

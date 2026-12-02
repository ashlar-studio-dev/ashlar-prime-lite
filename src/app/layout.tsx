import type { Metadata } from 'next'
import { ToastProvider } from '@/components/ui'
import './globals.css'

export const metadata: Metadata = {
  title: 'Ashlar Prime Lite — Free Next.js 15 & Tailwind v4 Dashboard',
  description: 'Open-source MIT starter dashboard built by Ashlar Studio.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased">
        <ToastProvider>{children}</ToastProvider>
      </body>
    </html>
  )
}

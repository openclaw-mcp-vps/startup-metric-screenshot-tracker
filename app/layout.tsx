import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'MetricWatch — Daily Metric Screenshots to Prevent Vanity Metric Drift',
  description: 'Automated screenshots of your key metric dashboards. AI-powered analysis detects when teams start gaming metrics. Built for startup founders, growth teams, and VCs.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="da743783-3042-4563-87af-8b21edab1d74"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}

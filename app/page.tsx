export default function Home() {
  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          Metric Integrity
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Stop Your Team From Gaming&nbsp;
          <span className="text-[#58a6ff]">Vanity Metrics</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto mb-8">
          MetricWatch takes daily automated screenshots of your dashboards and uses AI to detect when numbers are being massaged, cherry-picked, or gamed — before it becomes a culture problem.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg text-base transition-colors"
        >
          Start Tracking — $29/mo
        </a>
        <p className="mt-4 text-sm text-[#6e7681]">No credit card required for 7-day trial. Cancel anytime.</p>

        <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
            <div className="text-2xl mb-2">📸</div>
            <h3 className="font-semibold text-white mb-1">Scheduled Screenshots</h3>
            <p className="text-sm text-[#8b949e]">Puppeteer captures your dashboards daily. Immutable visual record of every metric over time.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
            <div className="text-2xl mb-2">🤖</div>
            <h3 className="font-semibold text-white mb-1">AI Drift Detection</h3>
            <p className="text-sm text-[#8b949e]">AI analyzes trends and flags suspicious spikes, definition changes, or sudden methodology shifts.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
            <div className="text-2xl mb-2">📊</div>
            <h3 className="font-semibold text-white mb-1">Historical Timeline</h3>
            <p className="text-sm text-[#8b949e]">Browse a full visual history of every tracked metric. Perfect for board prep and investor updates.</p>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-md mx-auto px-6 pb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8 text-center">
          <p className="text-[#58a6ff] font-semibold text-sm uppercase tracking-widest mb-2">Pro</p>
          <p className="text-5xl font-bold text-white mb-1">$29</p>
          <p className="text-[#8b949e] mb-6">per month</p>
          <ul className="text-sm text-[#c9d1d9] space-y-3 text-left mb-8">
            <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> Up to 20 tracked dashboards</li>
            <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> Daily automated screenshots</li>
            <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> AI gaming-pattern detection</li>
            <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> Slack & email alerts</li>
            <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> Unlimited historical storage</li>
            <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> Shareable investor reports</li>
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">Which dashboards can MetricWatch track?</h3>
            <p className="text-sm text-[#8b949e]">Any URL-accessible dashboard — Mixpanel, Amplitude, Stripe, Google Analytics, Looker, Metabase, and more. If you can open it in a browser, we can screenshot it.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">How does the AI detect metric gaming?</h3>
            <p className="text-sm text-[#8b949e]">Our AI compares screenshots over time and flags anomalies: sudden definition changes, unusual spikes before board meetings, or metrics that stop being reported. You get an alert with a visual diff.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">Is my dashboard data secure?</h3>
            <p className="text-sm text-[#8b949e]">Screenshots are encrypted at rest and in transit. We never store your dashboard credentials — screenshots are taken via secure session tokens you control and can revoke at any time.</p>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#21262d] text-center py-8 text-sm text-[#6e7681]">
        © {new Date().getFullYear()} MetricWatch. All rights reserved.
      </footer>
    </main>
  )
}

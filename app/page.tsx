export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          AI Review Management
        </span>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight mb-5">
          Auto-Reply to Google &amp; Yelp Reviews
          <span className="text-[#58a6ff]"> in Seconds</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto mb-8">
          ReviewReply AI monitors your reviews, crafts personalized responses that match your brand voice, and posts them automatically — so you never miss a review again.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href={checkoutUrl}
            className="bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg transition-colors text-base"
          >
            Start Free Trial — $14/mo
          </a>
          <a
            href="#faq"
            className="border border-[#30363d] hover:border-[#58a6ff] text-[#c9d1d9] font-semibold px-8 py-3 rounded-lg transition-colors text-base"
          >
            Learn More
          </a>
        </div>
        <div className="mt-10 grid grid-cols-3 gap-6 max-w-lg mx-auto">
          {[
            ['500+', 'Businesses'],
            ['98%', 'Response Rate'],
            ['4.9★', 'Avg Rating'],
          ].map(([val, label]) => (
            <div key={label} className="bg-[#161b22] border border-[#30363d] rounded-xl p-4">
              <div className="text-2xl font-extrabold text-[#58a6ff]">{val}</div>
              <div className="text-xs text-[#8b949e] mt-1">{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features strip */}
      <section className="bg-[#161b22] border-y border-[#30363d] py-10">
        <div className="max-w-4xl mx-auto px-6 grid sm:grid-cols-3 gap-8 text-center">
          {[
            ['🔔', 'Real-Time Monitoring', 'Webhooks & polling for Google and Yelp reviews the moment they land.'],
            ['🤖', 'AI-Crafted Replies', 'OpenAI generates on-brand responses for 5-star praise and 1-star complaints alike.'],
            ['📊', 'Analytics Dashboard', 'Track response times, sentiment trends, and review volume over time.'],
          ].map(([icon, title, desc]) => (
            <div key={title as string}>
              <div className="text-3xl mb-3">{icon}</div>
              <h3 className="font-bold text-white mb-2">{title}</h3>
              <p className="text-sm text-[#8b949e]">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-md mx-auto px-6 py-20 text-center">
        <h2 className="text-2xl font-extrabold text-white mb-2">Simple Pricing</h2>
        <p className="text-[#8b949e] mb-10">One plan. Everything included. Cancel anytime.</p>
        <div className="bg-[#161b22] border-2 border-[#58a6ff] rounded-2xl p-8">
          <div className="text-sm font-semibold text-[#58a6ff] uppercase tracking-widest mb-4">Pro Plan</div>
          <div className="text-5xl font-extrabold text-white mb-1">$14<span className="text-xl font-normal text-[#8b949e]">/mo</span></div>
          <p className="text-[#8b949e] text-sm mb-6">Billed monthly. No contracts.</p>
          <ul className="text-left space-y-3 mb-8">
            {[
              'Unlimited review monitoring',
              'Google & Yelp integration',
              'AI response generation',
              'Auto-post replies',
              'Custom tone & brand voice',
              'Analytics & reporting',
              'Email alerts',
              'Priority support',
            ].map((f) => (
              <li key={f} className="flex items-center gap-3 text-sm">
                <span className="text-[#58a6ff] font-bold">✓</span>
                <span>{f}</span>
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg transition-colors"
          >
            Get Started Now
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-extrabold text-white text-center mb-10">Frequently Asked Questions</h2>
        <div className="space-y-6">
          {[
            [
              'How does ReviewReply AI connect to my Google and Yelp accounts?',
              'You authenticate via OAuth during onboarding. We use official APIs and webhooks to monitor new reviews in real time — no scraping, fully compliant.',
            ],
            [
              'Can I customize the tone of the AI responses?',
              'Yes. During setup you describe your brand voice (friendly, professional, casual, etc.) and provide example responses. The AI learns your style and applies it to every reply.',
            ],
            [
              'What happens if I want to edit a response before it posts?',
              'By default, responses are queued for your approval in the dashboard. You can enable auto-post once you trust the quality, or keep manual review mode forever.',
            ],
          ].map(([q, a]) => (
            <div key={q as string} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <h3 className="font-semibold text-white mb-2">{q}</h3>
              <p className="text-sm text-[#8b949e] leading-relaxed">{a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#30363d] py-8 text-center text-xs text-[#8b949e]">
        © {new Date().getFullYear()} ReviewReply AI. All rights reserved.
      </footer>
    </main>
  )
}

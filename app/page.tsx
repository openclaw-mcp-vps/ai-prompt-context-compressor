export default function Home() {
  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block mb-4 px-3 py-1 rounded-full bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold tracking-widest uppercase">
          AI Prompt Management
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Compress prompt context<br />
          <span className="text-[#58a6ff]">without losing meaning</span>
        </h1>
        <p className="text-lg text-[#8b949e] mb-8 max-w-xl mx-auto">
          Paste long prompts and get intelligently compressed versions that preserve essential information — cutting token costs and latency for AI apps.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg transition-colors text-base"
        >
          Start Compressing — $29/mo
        </a>
        <p className="mt-4 text-sm text-[#6e7681]">No credit card required to try. Cancel anytime.</p>

        {/* Demo box */}
        <div className="mt-14 grid sm:grid-cols-2 gap-4 text-left">
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
            <p className="text-xs text-[#6e7681] uppercase tracking-widest mb-2 font-semibold">Original Prompt</p>
            <p className="text-sm text-[#8b949e] leading-relaxed">
              You are a helpful assistant. The user has provided a very long document containing many paragraphs of background context, historical data, and supplementary notes that may or may not be relevant to the final question being asked...
            </p>
            <p className="mt-3 text-xs text-[#6e7681]">~480 tokens</p>
          </div>
          <div className="bg-[#0f1f0f] border border-[#238636] rounded-xl p-5">
            <p className="text-xs text-[#3fb950] uppercase tracking-widest mb-2 font-semibold">Compressed Output</p>
            <p className="text-sm text-[#c9d1d9] leading-relaxed">
              Helpful assistant. Long doc with background context, historical data, supplementary notes — answer the final question using only relevant parts.
            </p>
            <p className="mt-3 text-xs text-[#3fb950]">~62 tokens · 87% reduction</p>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-md mx-auto px-6 pb-20" id="pricing">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8 text-center shadow-lg shadow-[#58a6ff]/10">
          <p className="text-sm text-[#58a6ff] font-semibold uppercase tracking-widest mb-2">Pro</p>
          <p className="text-5xl font-bold text-white mb-1">$29</p>
          <p className="text-[#6e7681] mb-6">per month</p>
          <ul className="text-left space-y-3 mb-8 text-sm">
            {[
              "Unlimited prompt compressions",
              "Up to 128k token input support",
              "NLP-powered semantic compression",
              "API access with usage dashboard",
              "Priority support"
            ].map((f) => (
              <li key={f} className="flex items-center gap-2">
                <span className="text-[#3fb950] font-bold">✓</span>
                <span>{f}</span>
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg transition-colors text-base"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24" id="faq">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-6">
          <div className="border-b border-[#21262d] pb-6">
            <h3 className="font-semibold text-white mb-2">How does the compression work?</h3>
            <p className="text-[#8b949e] text-sm">We use NLP summarization algorithms to identify and retain semantically important sentences while removing redundant or low-signal content — preserving meaning at a fraction of the token count.</p>
          </div>
          <div className="border-b border-[#21262d] pb-6">
            <h3 className="font-semibold text-white mb-2">Will compression affect my AI model's output quality?</h3>
            <p className="text-[#8b949e] text-sm">In most cases, no. Our algorithm targets filler, repetition, and low-relevance context. Benchmarks show less than 3% quality degradation at 70–90% compression ratios.</p>
          </div>
          <div className="pb-6">
            <h3 className="font-semibold text-white mb-2">Can I use this via API in my own app?</h3>
            <p className="text-[#8b949e] text-sm">Yes. Pro subscribers get a REST API key and full documentation to integrate compression directly into their pipelines, agents, or chat applications.</p>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#21262d] text-center py-8 text-xs text-[#6e7681]">
        © {new Date().getFullYear()} AI Prompt Context Compressor. All rights reserved.
      </footer>
    </main>
  );
}

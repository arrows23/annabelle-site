export default function AnnabelleLandingPage() {
  const contactEmail = "mjmuldowney@gmail.com";
  const joinHref = `mailto:${contactEmail}?subject=Join%20Annabelle`;
  const privacyHref = "/privacy";
  const tosHref = "/terms";
  return (
    <main className="min-h-screen bg-[#0D0B08] text-[#E8DCC8]">
      <nav className="sticky top-0 z-20 border-b border-[#8B7355]/15 bg-[#0D0B08]/80 backdrop-blur">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-4">
          <a href="#top" className="flex items-center gap-3 text-sm font-semibold tracking-[0.02em]">
            <span className="relative inline-flex h-3 w-3 rounded-full bg-[#D4A847] shadow-[0_0_24px_rgba(212,168,71,0.28)]">
              <span className="absolute inset-[-5px] rounded-full border border-[#D4A847]/20" />
            </span>
            <span>Annabelle</span>
          </a>
          <div className="flex items-center gap-5 text-sm text-[#A89880]">
            <a href="#features" className="hidden transition hover:text-[#E8DCC8] md:inline">Features</a>
            <a href="#how" className="hidden transition hover:text-[#E8DCC8] md:inline">How it works</a>
            <a href="#privacy" className="hidden transition hover:text-[#E8DCC8] md:inline">Privacy</a>
            <a href={joinHref} className="rounded-full bg-[#D4A847] px-4 py-2 font-semibold text-[#0D0B08] transition hover:-translate-y-0.5">Contact</a>
          </div>
        </div>
      </nav>
      <section id="top" className="mx-auto grid w-full max-w-6xl gap-8 px-5 py-20 md:grid-cols-[1.15fr_0.85fr] md:py-28">
        <div className="self-center">
          <div className="mb-5 inline-block text-xs uppercase tracking-[0.18em] text-[#D4A847]">Your personal operating system</div>
          <h1 className="max-w-4xl font-serif text-5xl leading-none tracking-[-0.04em] text-[#E8DCC8] sm:text-6xl md:text-7xl">Organize your life with one calm, intelligent assistant.</h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-[#A89880]">Annabelle helps you track goals, surface priorities, understand your inbox, and see your finances in one elegant place.</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a href={joinHref} className="rounded-full bg-[#D4A847] px-6 py-3 font-semibold text-[#0D0B08] transition hover:-translate-y-0.5">Join Annabelle</a>
            <a href="#features" className="rounded-full border border-[#8B7355]/30 bg-white/[0.01] px-6 py-3 font-semibold text-[#E8DCC8] transition hover:-translate-y-0.5">See how it works</a>
          </div>
        </div>
        <div className="rounded-[22px] border border-[#8B7355]/25 bg-gradient-to-b from-[#1A1610] to-[#14100C] p-5 shadow-2xl shadow-black/30">
          <div className="mb-4 flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-[#E8DCC8]/15" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#E8DCC8]/15" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#E8DCC8]/15" />
          </div>
          <div className="rounded-2xl border border-[#8B7355]/20 bg-[#0D0B08]/70 p-5">
            <div className="mb-4 flex items-center justify-between">
              <strong className="text-base font-semibold">Today</strong>
              <span className="rounded-full border border-[#D4A847]/25 px-2 py-1 text-[11px] uppercase tracking-[0.08em] text-[#D4A847]">Focused</span>
            </div>
            <div className="space-y-3">
              <div className="rounded-xl border border-[#8B7355]/20 bg-[#1A1610] p-4">
                <div className="text-sm font-medium text-[#E8DCC8]">What should I do next?</div>
                <div className="mt-1 text-xs text-[#A89880]">Surface the most important email, task, or decision.</div>
              </div>
              <div className="rounded-xl border border-[#8B7355]/20 bg-[#1A1610] p-4">
                <div className="text-sm font-medium text-[#E8DCC8]">Active goals</div>
                <div className="mt-1 text-xs text-[#A89880]">Track progress across work, health, money, growth, and life.</div>
              </div>
              <div className="rounded-xl border border-[#8B7355]/20 bg-[#1A1610] p-4">
                <div className="text-sm font-medium text-[#E8DCC8]">Money overview</div>
                <div className="mt-1 text-xs text-[#A89880]">See net worth and financial summaries in a clean, read-only view.</div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section id="features" className="mx-auto w-full max-w-6xl px-5 py-8 md:py-12">
        <div className="mb-8 max-w-3xl">
          <h2 className="font-serif text-4xl leading-tight tracking-[-0.03em] sm:text-5xl">Everything important, organized into one system.</h2>
          <p className="mt-3 text-lg text-[#A89880]">Annabelle is designed to feel less like another app to manage and more like a trusted assistant.</p>
        </div>
        <div className="grid gap-5 md:grid-cols-2">
          {[
            { title: "See what matters today", body: "Start with a daily dashboard that brings your priorities, active goals, and important signals into one calm overview." },
            { title: "Think clearly in one conversation", body: "Use a unified assistant thread for planning, reflection, problem solving, and execution." },
            { title: "Track goals across life", body: "Organize goals across work, health, money, relationships, growth, and life." },
            { title: "Connect your inbox without the noise", body: "With read-only Gmail access, Annabelle helps surface important emails." },
          ].map((feature) => (
            <div key={feature.title} className="rounded-[22px] border border-[#8B7355]/25 bg-[#1A1610] p-6 shadow-xl shadow-black/20">
              <h3 className="text-xl font-semibold text-[#E8DCC8]">{feature.title}</h3>
              <p className="mt-3 text-[#A89880]">{feature.body}</p>
            </div>
          ))}
        </div>
      </section>
      <section id="how" className="mx-auto w-full max-w-6xl px-5 py-12 md:py-16">
        <div className="mb-8 max-w-3xl">
          <h2 className="font-serif text-4xl leading-tight tracking-[-0.03em] sm:text-5xl">How it works</h2>
          <p className="mt-3 text-lg text-[#A89880]">Annabelle brings together your inputs, priorities, and connected signals into one assistant experience.</p>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {[
            { n: "1", title: "Connect what matters", body: "Add your goals and connect services you want Annabelle to understand." },
            { n: "2", title: "Let Annabelle organize the signal", body: "Annabelle turns scattered information into a clean dashboard." },
            { n: "3", title: "Move with clarity", body: "Ask questions, make plans, and act on what matters next." },
          ].map((step) => (
            <div key={step.n} className="rounded-[22px] border border-[#8B7355]/25 bg-[#1A1610] p-6 shadow-xl shadow-black/20">
              <div className="mb-4 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#D4A847]/15 font-bold text-[#D4A847]">{step.n}</div>
              <h3 className="text-lg font-semibold text-[#E8DCC8]">{step.title}</h3>
              <p className="mt-3 text-[#A89880]">{step.body}</p>
            </div>
          ))}
        </div>
      </section>
      <section id="privacy" className="mx-auto w-full max-w-6xl px-5 py-12 md:py-16">
        <div className="rounded-[24px] border border-[#8B7355]/25 bg-[#1A1610] p-7 shadow-2xl shadow-black/20">
          <div className="grid gap-6 md:grid-cols-[1fr_auto] md:items-center">
            <div>
              <div className="mb-3 text-xs uppercase tracking-[0.18em] text-[#D4A847]">Privacy</div>
              <h2 className="font-serif text-4xl leading-tight tracking-[-0.03em] sm:text-5xl">Your data stays yours.</h2>
              <p className="mt-4 max-w-3xl text-[#A89880]">Annabelle uses minimum access needed. Gmail and financial connections are read-only, and integrations can be disconnected at any time.</p>
            </div>
            <div className="flex gap-3">
              <a href={privacyHref} className="inline-flex rounded-full border border-[#8B7355]/30 bg-white/[0.01] px-5 py-3 font-semibold text-[#E8DCC8] transition hover:-translate-y-0.5">Privacy Policy</a>
              <a href={tosHref} className="inline-flex rounded-full border border-[#8B7355]/30 bg-white/[0.01] px-5 py-3 font-semibold text-[#E8DCC8] transition hover:-translate-y-0.5">Terms of Service</a>
            </div>
          </div>
        </div>
        <div className="mt-6 rounded-[24px] border border-[#8B7355]/25 bg-[#1A1610] p-7 shadow-2xl shadow-black/20">
          <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
            <div>
              <h3 className="text-2xl font-semibold text-[#E8DCC8]">Ready to simplify the way you run your life?</h3>
              <p className="mt-2 max-w-2xl text-[#A89880]">Annabelle helps you organize priorities, goals, inbox context, and financial visibility in one place.</p>
            </div>
            <div>
              <a href={joinHref} className="inline-flex rounded-full bg-[#D4A847] px-6 py-3 font-semibold text-[#0D0B08] transition hover:-translate-y-0.5">Join Annabelle</a>
            </div>
          </div>
        </div>
      </section>
      <footer className="mx-auto w-full max-w-6xl px-5 py-8 text-sm text-[#A89880]">
        <div className="flex flex-col gap-4 border-t border-[#8B7355]/15 pt-6 md:flex-row md:items-center md:justify-between">
          <div>&copy; 2026 Annabelle. All rights reserved.</div>
          <div className="flex flex-wrap gap-5">
            <a href={privacyHref} className="transition hover:text-[#E8DCC8]">Privacy Policy</a>
            <a href={tosHref} className="transition hover:text-[#E8DCC8]">Terms of Service</a>
            <a href={`mailto:${contactEmail}`} className="transition hover:text-[#E8DCC8]">{contactEmail}</a>
          </div>
        </div>
      </footer>
    </main>
  );
}

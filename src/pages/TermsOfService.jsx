import { Link } from "react-router-dom";

export default function TermsOfService() {
  const contactEmail = "mjmuldowney@gmail.com";
  const effectiveDate = "April 12, 2026";

  return (
    <main className="min-h-screen bg-[#0D0B08] text-[#E8DCC8]">
      <nav className="sticky top-0 z-20 border-b border-[#8B7355]/15 bg-[#0D0B08]/80 backdrop-blur">
        <div className="mx-auto flex w-full max-w-4xl items-center justify-between px-5 py-4">
          <Link to="/" className="flex items-center gap-3 text-sm font-semibold tracking-[0.02em]">
            <span className="relative inline-flex h-3 w-3 rounded-full bg-[#D4A847] shadow-[0_0_24px_rgba(212,168,71,0.28)]">
              <span className="absolute inset-[-5px] rounded-full border border-[#D4A847]/20" />
            </span>
            <span>Annabelle</span>
          </Link>
          <Link to="/" className="text-sm text-[#A89880] transition hover:text-[#E8DCC8]">&larr; Back to home</Link>
        </div>
      </nav>
      <article className="mx-auto w-full max-w-4xl px-5 py-16 md:py-24">
        <div className="mb-3 text-xs uppercase tracking-[0.18em] text-[#D4A847]">Legal</div>
        <h1 className="font-serif text-4xl leading-tight tracking-[-0.03em] sm:text-5xl">Terms of Service</h1>
        <p className="mt-4 text-[#A89880]">Effective date: {effectiveDate}</p>
        <div className="mt-12 space-y-10 text-[#c4b8a4] leading-7">
          <section>
            <h2 className="mb-4 text-xl font-semibold text-[#E8DCC8]">1. Acceptance of Terms</h2>
            <p>By accessing or using Annabelle (the "Service"), you agree to be bound by these Terms of Service. If you do not agree, you may not use the Service.</p>
          </section>
          <section>
            <h2 className="mb-4 text-xl font-semibold text-[#E8DCC8]">2. Description of Service</h2>
            <p>Annabelle is a personal AI assistant iOS application that helps you organize your priorities, goals, inbox, and finances through third-party integrations.</p>
          </section>
          <section>
            <h2 className="mb-4 text-xl font-semibold text-[#E8DCC8]">3. Eligibility</h2>
            <p>You must be at least 18 years old to use the Service.</p>
          </section>
          <section>
            <h2 className="mb-4 text-xl font-semibold text-[#E8DCC8]">4. User Accounts</h2>
            <p>You are responsible for maintaining the confidentiality of your account credentials and for all activities under your account.</p>
          </section>
          <section>
            <h2 className="mb-4 text-xl font-semibold text-[#E8DCC8]">5. Connected Services</h2>
            <p>Annabelle allows you to connect third-party services including Gmail, Apple Calendar, and financial institutions via Plaid. You may disconnect any service at any time. We are not responsible for third-party service availability or security.</p>
          </section>
          <section>
            <h2 className="mb-4 text-xl font-semibold text-[#E8DCC8]">6. AI-Powered Features</h2>
            <p>Annabelle uses artificial intelligence via Anthropic's Claude API. AI-generated content may contain errors. You should not rely solely on Annabelle for critical financial, legal, or medical decisions.</p>
            <p className="mt-3">Annabelle does not provide financial advice or investment recommendations. Financial data is for informational purposes only.</p>
          </section>
          <section>
            <h2 className="mb-4 text-xl font-semibold text-[#E8DCC8]">7. Acceptable Use</h2>
            <p>You agree not to use the Service for unlawful purposes, attempt unauthorized access, interfere with the Service, reverse engineer it, or share your account.</p>
          </section>
          <section>
            <h2 className="mb-4 text-xl font-semibold text-[#E8DCC8]">8. Intellectual Property</h2>
            <p>The Service is owned by Annabelle and protected by applicable intellectual property laws. You retain ownership of any data you provide.</p>
          </section>
          <section>
            <h2 className="mb-4 text-xl font-semibold text-[#E8DCC8]">9. Disclaimer of Warranties</h2>
            <p>The Service is provided "as is" and "as available" without warranties of any kind.</p>
          </section>
          <section>
            <h2 className="mb-4 text-xl font-semibold text-[#E8DCC8]">10. Limitation of Liability</h2>
            <p>To the maximum extent permitted by law, Annabelle shall not be liable for any indirect, incidental, special, consequential, or punitive damages.</p>
          </section>
          <section>
            <h2 className="mb-4 text-xl font-semibold text-[#E8DCC8]">11. Termination</h2>
            <p>We reserve the right to suspend or terminate access at any time. You may discontinue use at any time and request data deletion.</p>
          </section>
          <section>
            <h2 className="mb-4 text-xl font-semibold text-[#E8DCC8]">12. Changes to Terms</h2>
            <p>We may modify these Terms at any time. Continued use after changes constitutes acceptance.</p>
          </section>
          <section>
            <h2 className="mb-4 text-xl font-semibold text-[#E8DCC8]">13. Governing Law</h2>
            <p>These Terms shall be governed by the laws of the United States.</p>
          </section>
          <section>
            <h2 className="mb-4 text-xl font-semibold text-[#E8DCC8]">14. Contact</h2>
            <p>Questions? Contact us at <a href={`mailto:${contactEmail}`} className="text-[#D4A847] underline underline-offset-2">{contactEmail}</a>.</p>
          </section>
        </div>
      </article>
      <footer className="mx-auto w-full max-w-4xl px-5 py-8 text-sm text-[#A89880]">
        <div className="flex flex-col gap-4 border-t border-[#8B7355]/15 pt-6 md:flex-row md:items-center md:justify-between">
          <div>&copy; 2026 Annabelle. All rights reserved.</div>
          <div className="flex flex-wrap gap-5">
            <Link to="/privacy" className="transition hover:text-[#E8DCC8]">Privacy Policy</Link>
            <Link to="/terms" className="text-[#D4A847] transition hover:text-[#E8DCC8]">Terms of Service</Link>
            <a href={`mailto:${contactEmail}`} className="transition hover:text-[#E8DCC8]">{contactEmail}</a>
          </div>
        </div>
      </footer>
    </main>
  );
}

import { Link } from "react-router-dom";

export default function PrivacyPolicy() {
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
        <h1 className="font-serif text-4xl leading-tight tracking-[-0.03em] sm:text-5xl">Privacy Policy</h1>
        <p className="mt-4 text-[#A89880]">Effective date: {effectiveDate}</p>
        <div className="mt-12 space-y-10 text-[#c4b8a4] leading-7">
          <section>
            <h2 className="mb-4 text-xl font-semibold text-[#E8DCC8]">1. Introduction</h2>
            <p>Annabelle ("we," "our," or "us") is a personal AI assistant application. This Privacy Policy explains how we collect, use, store, and protect your information when you use the Annabelle iOS application and associated services.</p>
            <p className="mt-3">By using Annabelle, you agree to the collection and use of information in accordance with this policy.</p>
          </section>
          <section>
            <h2 className="mb-4 text-xl font-semibold text-[#E8DCC8]">2. Information We Collect</h2>
            <p><strong className="text-[#E8DCC8]">Account Information:</strong> Your name and email address for authentication.</p>
            <p className="mt-3"><strong className="text-[#E8DCC8]">Gmail Data (via Google OAuth):</strong> With your explicit consent, Annabelle requests read-only access to your Gmail account. We access email metadata and message content solely to generate summaries and priority signals. We do not modify, delete, send, or compose emails.</p>
            <p className="mt-3"><strong className="text-[#E8DCC8]">Calendar Data (via Apple EventKit):</strong> With your permission, Annabelle accesses your Apple Calendar to display upcoming events.</p>
            <p className="mt-3"><strong className="text-[#E8DCC8]">Financial Data (via Plaid):</strong> With your explicit consent, Annabelle connects to your financial institutions through Plaid to provide read-only account balances and transaction summaries. We do not store your bank login credentials.</p>
            <p className="mt-3"><strong className="text-[#E8DCC8]">Conversation Data:</strong> Your conversations with Annabelle are stored to maintain context, processed using Anthropic's Claude API.</p>
            <p className="mt-3"><strong className="text-[#E8DCC8]">Goals and Preferences:</strong> Information you manually enter such as goals, habits, and priority settings.</p>
          </section>
          <section>
            <h2 className="mb-4 text-xl font-semibold text-[#E8DCC8]">3. How We Use Your Information</h2>
            <p>We use your information exclusively to provide and improve the Service: generating your daily briefing, powering conversations with AI, tracking goals, displaying financial summaries, and improving accuracy.</p>
            <p className="mt-3">We do not sell, rent, or share your personal data with third parties for marketing or advertising purposes.</p>
          </section>
          <section>
            <h2 className="mb-4 text-xl font-semibold text-[#E8DCC8]">4. Google API Services — Limited Use Disclosure</h2>
            <p>Annabelle's use and transfer of information received from Google APIs adheres to the <a href="https://developers.google.com/terms/api-services-user-data-policy" target="_blank" rel="noopener noreferrer" className="text-[#D4A847] underline underline-offset-2 transition hover:text-[#E8DCC8]">Google API Services User Data Policy</a>, including the Limited Use requirements.</p>
            <p className="mt-3">We only use Google user data to provide and improve user-facing features. We do not transfer Google user data to third parties except as necessary to provide the service. We do not use Google user data for serving advertisements. We do not allow humans to read Google user data unless we have your affirmative consent or it is necessary for security or legal compliance.</p>
          </section>
          <section>
            <h2 className="mb-4 text-xl font-semibold text-[#E8DCC8]">5. Data Storage and Security</h2>
            <p>Your data is stored in Supabase with row-level security. Authentication tokens are stored in the iOS Keychain. All data transmission occurs over HTTPS with TLS encryption.</p>
            <p className="mt-3">We retain your data for as long as your account is active. You may request deletion at any time.</p>
          </section>
          <section>
            <h2 className="mb-4 text-xl font-semibold text-[#E8DCC8]">6. Third-Party Services</h2>
            <p><strong className="text-[#E8DCC8]">Anthropic (Claude API):</strong> Powers conversational intelligence. See <a href="https://www.anthropic.com/privacy" target="_blank" rel="noopener noreferrer" className="text-[#D4A847] underline underline-offset-2">Anthropic's Privacy Policy</a>.</p>
            <p className="mt-3"><strong className="text-[#E8DCC8]">Plaid:</strong> Facilitates read-only financial connections. See <a href="https://plaid.com/legal/#end-user-privacy-policy" target="_blank" rel="noopener noreferrer" className="text-[#D4A847] underline underline-offset-2">Plaid's Privacy Policy</a>.</p>
            <p className="mt-3"><strong className="text-[#E8DCC8]">Google (Gmail API):</strong> Provides read-only email access. See <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className="text-[#D4A847] underline underline-offset-2">Google's Privacy Policy</a>.</p>
            <p className="mt-3"><strong className="text-[#E8DCC8]">Supabase:</strong> Provides database infrastructure. See <a href="https://supabase.com/privacy" target="_blank" rel="noopener noreferrer" className="text-[#D4A847] underline underline-offset-2">Supabase's Privacy Policy</a>.</p>
          </section>
          <section>
            <h2 className="mb-4 text-xl font-semibold text-[#E8DCC8]">7. Your Rights</h2>
            <p>You have the right to: access, correct, or delete your personal data; revoke any connected integration at any time; request a copy of your data; and withdraw consent for data processing.</p>
            <p className="mt-3">Contact us at <a href={`mailto:${contactEmail}`} className="text-[#D4A847] underline underline-offset-2">{contactEmail}</a>.</p>
          </section>
          <section>
            <h2 className="mb-4 text-xl font-semibold text-[#E8DCC8]">8. Children's Privacy</h2>
            <p>Annabelle is not intended for use by anyone under 18. We do not knowingly collect information from children.</p>
          </section>
          <section>
            <h2 className="mb-4 text-xl font-semibold text-[#E8DCC8]">9. Changes to This Policy</h2>
            <p>We may update this Privacy Policy from time to time. Continued use after changes constitutes acceptance.</p>
          </section>
          <section>
            <h2 className="mb-4 text-xl font-semibold text-[#E8DCC8]">10. Contact</h2>
            <p>Questions? Contact us at <a href={`mailto:${contactEmail}`} className="text-[#D4A847] underline underline-offset-2">{contactEmail}</a>.</p>
          </section>
        </div>
      </article>
      <footer className="mx-auto w-full max-w-4xl px-5 py-8 text-sm text-[#A89880]">
        <div className="flex flex-col gap-4 border-t border-[#8B7355]/15 pt-6 md:flex-row md:items-center md:justify-between">
          <div>&copy; 2026 Annabelle. All rights reserved.</div>
          <div className="flex flex-wrap gap-5">
            <Link to="/privacy" className="text-[#D4A847] transition hover:text-[#E8DCC8]">Privacy Policy</Link>
            <Link to="/terms" className="transition hover:text-[#E8DCC8]">Terms of Service</Link>
            <a href={`mailto:${contactEmail}`} className="transition hover:text-[#E8DCC8]">{contactEmail}</a>
          </div>
        </div>
      </footer>
    </main>
  );
}

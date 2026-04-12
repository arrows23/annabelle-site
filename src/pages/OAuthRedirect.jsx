import { useEffect } from "react";

export default function OAuthRedirect() {
  useEffect(() => {
    // The iOS app will intercept this redirect via deep link / universal link.
    // This page exists as a fallback if the user lands here in a browser.
  }, []);

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#0D0B08] text-[#E8DCC8]">
      <div className="mx-auto max-w-md px-5 text-center">
        <div className="mb-6 flex justify-center">
          <span className="relative inline-flex h-5 w-5 rounded-full bg-[#D4A847] shadow-[0_0_24px_rgba(212,168,71,0.28)]">
            <span className="absolute inset-[-6px] rounded-full border border-[#D4A847]/20" />
          </span>
        </div>
        <h1 className="font-serif text-3xl tracking-[-0.03em]">Redirecting to Annabelle</h1>
        <p className="mt-4 text-[#A89880] leading-7">
          You are being redirected back to the Annabelle app. If you are not redirected automatically,
          please open the Annabelle app on your device.
        </p>
        <div className="mt-8">
          <div className="inline-flex h-8 w-8 animate-spin rounded-full border-2 border-[#8B7355]/30 border-t-[#D4A847]" />
        </div>
      </div>
    </main>
  );
}

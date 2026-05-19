import { useEffect, useRef, useState } from 'react';

import { SEOHelmet } from '../components/SEOHelmet';
import { LiquidGlassCard } from '../components/LiquidGlassCard';
import { useReducedMotion } from '../hooks/useReducedMotion';

export default function PrivacyPolicyPage() {
  const reduced = useReducedMotion();
  const headingRef = useRef<HTMLHeadingElement>(null);
  const [mounted] = useState(false);

  // keep mounted unused to avoid extra render triggers; deterministic content only


  useEffect(() => {
    // Keep lint happy by not using setState or location-driven effects
    // (page doesn't need re-animated on every navigation)
    if (reduced) return;
    if (!headingRef.current) return;

    headingRef.current.style.transform = 'translateY(8px)';
    headingRef.current.style.opacity = '0';

    const t = window.setTimeout(() => {
      if (!headingRef.current) return;
      headingRef.current.style.transition = 'opacity 400ms ease, transform 400ms ease';
      headingRef.current.style.opacity = '1';
      headingRef.current.style.transform = 'translateY(0px)';
    }, 0);

    return () => window.clearTimeout(t);
  }, [reduced]);


  return (
    <>
      <SEOHelmet
        title="Privacy Policy — Galih Adam | Visual Communication Designer"
        description="This privacy policy explains how your personal information is collected, used, and protected when you use the contact form."
        path="/privacy-policy"
        imageUrl="/assets/logo-gal.png"
        robots="index,follow"
      />

      <section className="section-padding pt-32 lg:pt-40 pb-16 bg-black">
        <div className="max-w-3xl mx-auto">
          <div className="font-mono text-xs text-gold tracking-[0.2em] uppercase block mb-4">
            Privacy Policy
          </div>
          <h1
            ref={headingRef}
            className="font-display text-4xl sm:text-5xl lg:text-6xl text-white leading-[1.05] mb-6"
          >
            Your Data, Protected
          </h1>
          <p className="font-body text-gray text-lg leading-relaxed">
            This privacy policy explains how your personal information is collected, used, and protected when you use the contact form.
          </p>
        </div>
      </section>

      <section className="section-padding py-12 bg-black-surface border-t border-[#222]">
        <div className="max-w-3xl mx-auto">
          <LiquidGlassCard className="p-8 md:p-10 border-gold/20">
            <div className="space-y-5 font-body text-sm md:text-base text-gray leading-relaxed">
              <p>
                <strong className="text-white">Information Collection:</strong> When you submit the contact form, we collect your name, email address, and message content. This information is used solely to respond to your inquiry.
              </p>
              <p>
                <strong className="text-white">Data Usage:</strong> Your information is sent directly via email and is not stored in any database or shared with third parties.
              </p>
              <p>
                <strong className="text-white">Contact:</strong> For any privacy-related questions, please contact adamgalih489@gmail.com.
              </p>
            </div>

            <div className="mt-8 text-xs text-gray">
              {mounted ? (
                <span>
                  Last updated: {new Date().toLocaleDateString('en-GB', { year: 'numeric', month: 'short', day: '2-digit' })}
                </span>
              ) : null}
            </div>
          </LiquidGlassCard>
        </div>
      </section>
    </>
  );
}


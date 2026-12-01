"use client";

import { Nav } from "./Nav";
import { HeroCTA } from "./HeroCTA";
import { HeroDashboard } from "./HeroDashboard";
import { FadeIn } from "./FadeIn";
import { useLocale } from "@/lib/i18n";

const t = {
  en: {
    badge: "Now accepting early access signups",
    headline1: "Finally, property management",
    headline2: "that doesn\u2019t feel like a second job.",
    subhead:
      "Dory is the simple way to manage your rentals: rent collection, leases, maintenance, and tenant communication, all in one dashboard. Free to start, and built for landlords who\u2019ve never used property software before. Your tenants\u2019 on-time payments can even help them build real credit, automatically.",
  },
  fr: {
    badge: "Inscriptions en acc\u00e8s anticip\u00e9 maintenant ouvertes",
    headline1: "Des locataires v\u00e9rifi\u00e9s.",
    headline2: "Un loyer qui construit vers l\u2019accession \u00e0 la propri\u00e9t\u00e9.",
    subhead:
      "G\u00e9rez vos locations avec un historique locatif v\u00e9rifi\u00e9. Les paiements \u00e0 temps de vos locataires les aident \u00e0 b\u00e2tir leur cr\u00e9dit vers l\u2019achat d\u2019une maison. Vous obtenez des locataires qui traitent votre propri\u00e9t\u00e9 comme si leur avenir en d\u00e9pendait.",
  },
};

export function Hero() {
  const { locale } = useLocale();
  const text = t[locale];

  return (
    <section className="relative overflow-hidden bg-white">
      <Nav />

      {/* Animated gradient blobs — hero background */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] rounded-full bg-brand-deep/[0.07] blur-[120px] animate-blob-1" />
        <div className="absolute top-[10%] right-[-15%] w-[50%] h-[50%] rounded-full bg-brand-sky/[0.06] blur-[100px] animate-blob-2" />
        <div className="absolute bottom-[-10%] left-[30%] w-[40%] h-[40%] rounded-full bg-brand-azure/[0.05] blur-[80px] animate-blob-3" />
      </div>

      <div className="relative pt-32 pb-section-lg">
        <div className="mx-auto max-w-6xl px-6 text-center">
          {/* Shimmer badge */}
          <FadeIn delay={0}>
            <div className="inline-flex items-center gap-2.5 rounded-full border border-glass-border bg-white/80 backdrop-blur-sm px-4 py-1.5 mb-8 shimmer-badge">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-core opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-core" />
              </span>
              <span className="text-xs font-medium text-muted-foreground">
                {text.badge}
              </span>
            </div>
          </FadeIn>

          {/* Headline */}
          <FadeIn delay={0.1}>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[80px] font-bold tracking-[-0.04em] leading-[1.05] mb-6 text-balance">
              <span className="text-gradient">{text.headline1}</span>
              <br />
              <span className="text-gradient-animated">{text.headline2}</span>
            </h1>
          </FadeIn>

          {/* Subhead */}
          <FadeIn delay={0.25}>
            <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed mb-10">
              {text.subhead}
            </p>
          </FadeIn>

          {/* CTAs */}
          <FadeIn delay={0.4}>
            <HeroCTA />
          </FadeIn>

          {/* Dashboard mockup */}
          <FadeIn delay={0.55}>
            <HeroDashboard />
          </FadeIn>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
}

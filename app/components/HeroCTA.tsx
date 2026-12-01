"use client";

import { ArrowRight } from "lucide-react";
import { useLocale } from "@/lib/i18n";

const t = {
  en: { cta: "Join the waitlist", secondary: "See how it works" },
  fr: { cta: "Rejoindre la liste d\u2019attente", secondary: "Voir comment \u00e7a fonctionne" },
};

export function HeroCTA() {
  const { locale } = useLocale();
  const text = t[locale];

  return (
    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
      <div className="relative group">
        <div
          className="absolute -inset-1 rounded-full opacity-0 group-hover:opacity-60 blur-xl transition-opacity duration-500"
          style={{ background: "var(--gradient-brand)" }}
        />
        <a
          href="#waitlist"
          className="relative inline-flex items-center gap-2 text-white font-semibold text-base px-8 py-3.5 rounded-full hover:scale-[1.03] active:scale-[0.98] transition-all duration-300 ease-out"
          style={{ background: "var(--gradient-brand)" }}
        >
          {text.cta}
          <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
        </a>
      </div>
      <a
        href="#how-it-works"
        className="text-muted-foreground hover:text-foreground text-sm font-medium px-5 py-2.5 rounded-full border border-black/[0.08] hover:border-black/[0.15] hover:bg-white transition-all duration-200"
      >
        {text.secondary}
      </a>
    </div>
  );
}

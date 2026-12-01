"use client";

import { useLocale } from "@/lib/i18n";

const t = {
  en: {
    description: "Property management for landlords who want better tenants and simpler operations.",
    productLabel: "Product",
    connectLabel: "Connect",
    features: "Features",
    compare: "Compare",
    faq: "FAQ",
    copyright: "Dory. All rights reserved.",
    terms: "Terms",
    privacy: "Privacy",
  },
  fr: {
    description: "Gestion immobili\u00e8re pour les propri\u00e9taires qui veulent de meilleurs locataires et des op\u00e9rations plus simples.",
    productLabel: "Produit",
    connectLabel: "Contact",
    features: "Fonctionnalit\u00e9s",
    compare: "Comparer",
    faq: "FAQ",
    copyright: "Dory. Tous droits r\u00e9serv\u00e9s.",
    terms: "Conditions",
    privacy: "Confidentialit\u00e9",
  },
};

export function Footer() {
  const { locale } = useLocale();
  const text = t[locale];

  return (
    <footer className="pt-16 pb-10 border-t border-black/[0.06] bg-[#f8fafc]">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col sm:flex-row items-start justify-between gap-10 mb-12">
          <div className="flex flex-col gap-1 items-start">
            <img src="/brand/dorylogoblack.svg" alt="Dory" className="h-20 w-auto -ml-1 -mb-4" />
            <p className="text-sm text-muted-foreground max-w-xs leading-relaxed">{text.description}</p>
          </div>

          <div className="flex gap-16">
            <div className="flex flex-col gap-3">
              <p className="text-xs font-semibold uppercase tracking-[0.1em] text-foreground">{text.productLabel}</p>
              <a href="#how-it-works" className="text-sm text-muted-foreground hover:text-foreground transition-colors">{text.features}</a>
              <a href="#why-dory" className="text-sm text-muted-foreground hover:text-foreground transition-colors">{text.compare}</a>
              <a href="#faq" className="text-sm text-muted-foreground hover:text-foreground transition-colors">{text.faq}</a>
            </div>
            <div className="flex flex-col gap-3">
              <p className="text-xs font-semibold uppercase tracking-[0.1em] text-foreground">{text.connectLabel}</p>
              <a href="mailto:info@joindory.com" className="text-sm text-muted-foreground hover:text-foreground transition-colors">info@joindory.com</a>
              <a href="https://linkedin.com/company/joindory" target="_blank" rel="noopener noreferrer" className="text-sm text-muted-foreground hover:text-foreground transition-colors">LinkedIn</a>
              <a href="https://instagram.com/joindory" target="_blank" rel="noopener noreferrer" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Instagram</a>
            </div>
          </div>
        </div>

        <div className="h-px bg-gradient-to-r from-transparent via-black/[0.08] to-transparent mb-6" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          <span className="text-xs text-muted-foreground">&copy; {new Date().getFullYear()} {text.copyright}</span>
          <div className="flex items-center gap-4 text-xs text-muted-foreground">
            <a href="/terms" className="hover:text-foreground transition-colors">{text.terms}</a>
            <a href="/privacy" className="hover:text-foreground transition-colors">{text.privacy}</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

"use client";

import { Home, TrendingUp, Users } from "lucide-react";
import { FadeIn } from "./FadeIn";
import { TiltCard } from "./TiltCard";
import { useLocale } from "@/lib/i18n";

const icons = [Home, TrendingUp, Users];

const t = {
  en: {
    label: "Who it\u2019s for",
    headline1: "Built for how you ",
    headline2: "actually operate.",
    description:
      "Whether you manage 2 doors or 200, Dory fits your workflow. No enterprise complexity, no spreadsheet chaos.",
    personas: [
      { title: "Self-managing landlords", description: "You manage your own properties and need one place for rent, tenants, and maintenance instead of five different tools." },
      { title: "Growing portfolio investors", description: "You\u2019re scaling your portfolio and need tools that grow with you without enterprise pricing or complexity." },
      { title: "Family and team operators", description: "Multiple people manage your properties. Everyone needs visibility into payments, tickets, and tenants." },
    ],
  },
  fr: {
    label: "Pour qui",
    headline1: "Con\u00e7u pour votre fa\u00e7on ",
    headline2: "de travailler.",
    description:
      "Que vous g\u00e9riez 2 portes ou 200, Dory s\u2019adapte \u00e0 votre flux de travail. Pas de complexit\u00e9 d\u2019entreprise, pas de chaos de feuilles de calcul.",
    personas: [
      { title: "Propri\u00e9taires autog\u00e9r\u00e9s", description: "Vous g\u00e9rez vos propres propri\u00e9t\u00e9s et avez besoin d\u2019un seul endroit pour le loyer, les locataires et l\u2019entretien au lieu de cinq outils diff\u00e9rents." },
      { title: "Investisseurs en croissance", description: "Vous agrandissez votre portefeuille et avez besoin d\u2019outils qui grandissent avec vous sans prix d\u2019entreprise ni complexit\u00e9." },
      { title: "Op\u00e9rateurs familiaux et d\u2019\u00e9quipe", description: "Plusieurs personnes g\u00e8rent vos propri\u00e9t\u00e9s. Tout le monde a besoin de visibilit\u00e9 sur les paiements, les billets et les locataires." },
    ],
  },
};

export function WhoItsFor() {
  const { locale } = useLocale();
  const text = t[locale];

  return (
    <section id="who-its-for" className="relative py-section">
      <div className="pointer-events-none absolute inset-0" style={{ background: "var(--glow-center)" }} />

      <div className="mx-auto max-w-6xl px-6">
        <FadeIn className="max-w-3xl mb-16">
          <p className="text-sm font-medium text-brand-azure mb-3">
            {text.label}
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.03em] leading-[1.1] mb-6 text-balance">
            <span className="text-gradient">{text.headline1}</span>
            <span className="text-gradient-brand">{text.headline2}</span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl">
            {text.description}
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {text.personas.map((persona, i) => {
            const Icon = icons[i];
            return (
              <FadeIn key={i} delay={i * 0.12}>
                <TiltCard className="rounded-xl bg-white border border-black/[0.06] p-6 h-full group">
                  <Icon className="h-6 w-6 text-brand-azure mb-4 transition-colors group-hover:text-brand-core" />
                  <h3 className="font-semibold text-foreground mb-2">{persona.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {persona.description}
                  </p>
                </TiltCard>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}

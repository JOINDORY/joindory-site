"use client";

import { Check, X, Minus } from "lucide-react";
import { FadeIn } from "./FadeIn";
import { useLocale } from "@/lib/i18n";

type CellValue = "yes" | "no" | "partial" | string;

const t = {
  en: {
    label: "Comparison",
    headline1: "Why ",
    headline2: "Dory.",
    description: "Not a spreadsheet. Not enterprise software. Built for landlords who manage their own properties and want tenants who pay on time.",
    headers: { dory: "Dory", spreadsheet: "Free landlord tools", enterprise: "Enterprise PM" },
    rows: [
      { label: "Setup time", dory: "Minutes", spreadsheet: "Minutes to hours", enterprise: "Days, often with a call" },
      { label: "Rent collection", dory: "Built-in", spreadsheet: "Built-in", enterprise: "Built-in" },
      { label: "Tenant portal and chat", dory: "Built-in", spreadsheet: "Payments only", enterprise: "Built-in" },
      { label: "Tenant screening", dory: "yes", spreadsheet: "yes", enterprise: "yes" },
      { label: "TAL / LTB notice generation", dory: "yes", spreadsheet: "no", enterprise: "partial" },
      { label: "Tenant rent reporting", dory: "Built-in, free", spreadsheet: "Often a paid add-on", enterprise: "no" },
      { label: "Price for 5 doors", dory: "Free", spreadsheet: "Free", enterprise: "$50 to $150/mo" },
      { label: "Designed for", dory: "1 unit or 50", spreadsheet: "Any size", enterprise: "200+ doors" },
    ],
  },
  fr: {
    label: "Comparaison",
    headline1: "Pourquoi ",
    headline2: "Dory.",
    description: "Ni une feuille de calcul. Ni un logiciel d\u2019entreprise. Con\u00e7u pour les propri\u00e9taires qui g\u00e8rent leurs propres propri\u00e9t\u00e9s et veulent des locataires qui paient \u00e0 temps.",
    headers: { dory: "Dory", spreadsheet: "Outils gratuits pour propri\u00e9taires", enterprise: "Logiciel d\u2019entreprise" },
    rows: [
      { label: "Temps de configuration", dory: "Minutes", spreadsheet: "Minutes \u00e0 heures", enterprise: "Jours, souvent avec un appel" },
      { label: "Collecte de loyer", dory: "Int\u00e9gr\u00e9", spreadsheet: "Int\u00e9gr\u00e9", enterprise: "Int\u00e9gr\u00e9" },
      { label: "Portail locataire et clavardage", dory: "Int\u00e9gr\u00e9", spreadsheet: "Paiements seulement", enterprise: "Int\u00e9gr\u00e9" },
      { label: "S\u00e9lection des locataires", dory: "yes", spreadsheet: "yes", enterprise: "yes" },
      { label: "G\u00e9n\u00e9ration d\u2019avis TAL / LTB", dory: "yes", spreadsheet: "no", enterprise: "partial" },
      { label: "D\u00e9claration de loyer", dory: "Int\u00e9gr\u00e9, gratuit", spreadsheet: "Souvent un ajout payant", enterprise: "no" },
      { label: "Prix pour 5 portes", dory: "Gratuit", spreadsheet: "Gratuit", enterprise: "50 \u00e0 150\u00a0$/mois" },
      { label: "Con\u00e7u pour", dory: "1 logement ou 50", spreadsheet: "Toute taille", enterprise: "200+ portes" },
    ],
  },
};

function CellContent({ value, highlight }: { value: CellValue; highlight?: boolean }) {
  if (value === "yes") return <Check className={`h-4 w-4 ${highlight ? "text-brand-core" : "text-muted-foreground"}`} />;
  if (value === "no") return <X className="h-4 w-4 text-muted-foreground/30" />;
  if (value === "partial") return <Minus className="h-4 w-4 text-muted-foreground/50" />;
  return <span className={`text-sm ${highlight ? "text-foreground font-medium" : "text-muted-foreground"}`}>{value}</span>;
}

export function WhyDory() {
  const { locale } = useLocale();
  const text = t[locale];

  return (
    <section id="why-dory" className="relative py-section mesh-gradient">
      <div className="pointer-events-none absolute inset-0" style={{ background: "var(--glow-center)" }} />

      <div className="mx-auto max-w-6xl px-6">
        <FadeIn className="max-w-3xl mb-16">
          <p className="text-sm font-medium text-brand-azure mb-3">{text.label}</p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.03em] leading-[1.1] mb-6 text-balance">
            <span className="text-gradient">{text.headline1}</span>
            <span className="text-gradient-brand">{text.headline2}</span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl">{text.description}</p>
        </FadeIn>

        <FadeIn>
          <div className="overflow-x-auto glass rounded-2xl elevated">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-glass-border">
                  <th className="py-4 px-5 text-sm font-medium text-muted-foreground w-1/4" />
                  <th className="py-4 px-5 text-sm font-semibold text-brand-azure">{text.headers.dory}</th>
                  <th className="py-4 px-5 text-sm font-medium text-muted-foreground">{text.headers.spreadsheet}</th>
                  <th className="py-4 px-5 text-sm font-medium text-muted-foreground">{text.headers.enterprise}</th>
                </tr>
              </thead>
              <tbody>
                {text.rows.map((row) => (
                  <tr key={row.label} className="border-b border-glass-border last:border-0 transition-colors hover:bg-glass-hover">
                    <td className="py-4 px-5 text-sm font-medium text-foreground">{row.label}</td>
                    <td className="py-4 px-5"><CellContent value={row.dory} highlight /></td>
                    <td className="py-4 px-5"><CellContent value={row.spreadsheet} /></td>
                    <td className="py-4 px-5"><CellContent value={row.enterprise} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

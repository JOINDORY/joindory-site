"use client";

import { useEffect, useRef, useState } from "react";
import { CreditCard, FileText, MessageSquare, Search } from "lucide-react";
import { FadeIn } from "./FadeIn";
import { TiltCard } from "./TiltCard";
import { useLocale } from "@/lib/i18n";

const icons = [CreditCard, FileText, MessageSquare, Search];

const t = {
  en: {
    label: "The problem",
    headline1: "You already know ",
    headline2: "this workflow.",
    description:
      "Rent collection in one app, leases in another, maintenance in your text messages. Managing your doors means stitching together tools that were never built to work together.",
    pains: [
      { title: "Rent collection is all over the place.", description: "You manually track who paid, who didn\u2019t, and chase late payments across email and text.", tag: "Payments" },
      { title: "Leases live in filing cabinets.", description: "Rent increase notices, Section G disclosures, N1 forms. Scattered across paper copies, folders, and inboxes.", tag: "Documents" },
      { title: "Maintenance lives in text messages.", description: "Tenant requests come through every channel. Nothing tracked. Nothing documented.", tag: "Maintenance" },
      { title: "No way to vet a new tenant.", description: "No verified history. No track record. Just a gut feeling and a reference call.", tag: "Screening" },
    ],
  },
  fr: {
    label: "Le probl\u00e8me",
    headline1: "Vous connaissez d\u00e9j\u00e0 ",
    headline2: "ce processus.",
    description:
      "La collecte de loyer dans une application, les baux dans une autre, l\u2019entretien dans vos textos. G\u00e9rer vos portes signifie assembler des outils qui n\u2019ont jamais \u00e9t\u00e9 con\u00e7us pour fonctionner ensemble.",
    pains: [
      { title: "La collecte de loyer est \u00e9parpill\u00e9e.", description: "Vous suivez manuellement qui a pay\u00e9, qui n\u2019a pas pay\u00e9, et vous courez apr\u00e8s les paiements en retard par courriel et texto.", tag: "Paiements" },
      { title: "Les baux vivent dans des classeurs.", description: "Avis de modification de bail, divulgation de la Section G, formulaires N1. \u00c9parpill\u00e9s entre copies papier, dossiers et bo\u00eetes de r\u00e9ception.", tag: "Documents" },
      { title: "L\u2019entretien vit dans les textos.", description: "Les demandes des locataires arrivent par tous les canaux. Rien n\u2019est suivi. Rien n\u2019est document\u00e9.", tag: "Entretien" },
      { title: "Aucun moyen de v\u00e9rifier un locataire.", description: "Pas d\u2019historique v\u00e9rifi\u00e9. Pas de bilan. Juste une intuition et un appel de r\u00e9f\u00e9rence.", tag: "S\u00e9lection" },
    ],
  },
};

function PainCard({
  pain,
  iconIndex,
  index,
  revealed,
}: {
  pain: { title: string; description: string; tag: string };
  iconIndex: number;
  index: number;
  revealed: boolean;
}) {
  const Icon = icons[iconIndex];
  return (
    <div
      style={{
        opacity: revealed ? 1 : 0,
        transform: revealed ? "translateY(0)" : "translateY(16px)",
        transition: "all 0.7s cubic-bezier(0.16, 1, 0.3, 1)",
        transitionDelay: `${index * 100}ms`,
      }}
    >
      <TiltCard className="relative rounded-xl bg-white border border-black/[0.06] p-6 h-full group">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#f97316]/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        <div className="flex items-center justify-between mb-4">
          <div className="w-9 h-9 rounded-lg bg-[#fff7ed] flex items-center justify-center transition-colors duration-300 group-hover:bg-[#ffedd5]">
            <Icon className="h-4 w-4 text-[#f97316] transition-transform duration-300 group-hover:scale-110" />
          </div>
          <span className="text-[10px] font-medium text-[#94a3b8] uppercase tracking-wider">
            {pain.tag}
          </span>
        </div>

        <h3 className="font-semibold text-foreground mb-2">{pain.title}</h3>
        <p className="text-sm text-muted-foreground leading-relaxed">
          {pain.description}
        </p>
      </TiltCard>
    </div>
  );
}

export function Problem() {
  const ref = useRef<HTMLDivElement>(null);
  const [revealed, setRevealed] = useState(false);
  const { locale } = useLocale();
  const text = t[locale];

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="problem" className="relative py-section">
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

        <div ref={ref} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {text.pains.map((pain, i) => (
            <PainCard key={i} pain={pain} iconIndex={i} index={i} revealed={revealed} />
          ))}
        </div>
      </div>
    </section>
  );
}

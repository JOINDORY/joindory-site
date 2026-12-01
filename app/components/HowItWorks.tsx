"use client";

import { useEffect, useRef, useState } from "react";
import { Building2, Users, Wallet, LayoutDashboard } from "lucide-react";
import { FadeIn } from "./FadeIn";
import { TiltCard } from "./TiltCard";
import { useLocale } from "@/lib/i18n";

const icons = [Building2, Users, Wallet, LayoutDashboard];
const spans = ["md:col-span-2 md:row-span-2", "", "", "md:col-span-4"];

const t = {
  en: {
    label: "How it works",
    headline1: "Four steps. ",
    headline2: "No training manual.",
    description: "Add your properties, assign tenants, collect rent, and manage everything from one dashboard. Set up in minutes, not days.",
    steps: [
      { number: "01", title: "Add your properties.", description: "Create properties, add units, upload leases. Set up your entire portfolio in minutes.", details: ["Properties and units", "Lease uploads", "Tenant assignment"] },
      { number: "02", title: "Assign your tenants.", description: "Link tenants to units, set lease terms, and track move-in dates. Their verified rental history follows them.", details: ["Tenant profiles", "Lease terms", "Verified rental history"] },
      { number: "03", title: "Collect rent.", description: "Tenants pay online, you get paid directly to your bank account. Log cash and cheque payments manually.", details: ["Online payments", "Direct deposits", "Manual tracking"] },
      { number: "04", title: "Run every door.", description: "Balances, vacancies, maintenance tickets, tenant communication, compliance notices. One dashboard.", details: ["Maintenance tickets", "Vacancy tracking", "TAL / LTB notices"] },
    ],
  },
  fr: {
    label: "Comment \u00e7a fonctionne",
    headline1: "Quatre \u00e9tapes. ",
    headline2: "Aucun manuel requis.",
    description: "Ajoutez vos propri\u00e9t\u00e9s, assignez vos locataires, collectez le loyer et g\u00e9rez tout depuis un seul tableau de bord. Configuration en minutes, pas en jours.",
    steps: [
      { number: "01", title: "Ajoutez vos propri\u00e9t\u00e9s.", description: "Cr\u00e9ez des propri\u00e9t\u00e9s, ajoutez des unit\u00e9s, t\u00e9l\u00e9versez vos baux. Configurez votre portefeuille en quelques minutes.", details: ["Propri\u00e9t\u00e9s et unit\u00e9s", "T\u00e9l\u00e9versement de baux", "Assignation de locataires"] },
      { number: "02", title: "Assignez vos locataires.", description: "Liez les locataires aux unit\u00e9s, d\u00e9finissez les termes du bail et suivez les dates d\u2019emm\u00e9nagement. Leur historique locatif v\u00e9rifi\u00e9 les suit.", details: ["Profils locataires", "Termes du bail", "Historique locatif v\u00e9rifi\u00e9"] },
      { number: "03", title: "Collectez le loyer.", description: "Les locataires paient en ligne, vous recevez le paiement directement dans votre compte bancaire. Enregistrez les paiements en esp\u00e8ces et par ch\u00e8que manuellement.", details: ["Paiements en ligne", "D\u00e9p\u00f4ts directs", "Suivi manuel"] },
      { number: "04", title: "G\u00e9rez chaque porte.", description: "Soldes, vacances, billets d\u2019entretien, communication avec les locataires, avis de conformit\u00e9. Un seul tableau de bord.", details: ["Billets d\u2019entretien", "Suivi des vacances", "Avis TAL / LTB"] },
    ],
  },
};

export function HowItWorks() {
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
    <section id="how-it-works" className="relative py-section mesh-gradient">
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

        <div ref={ref} className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {text.steps.map((step, i) => {
            const Icon = icons[i];
            const isHero = i === 0;
            return (
              <div
                key={step.number}
                className={spans[i]}
                style={{
                  opacity: revealed ? 1 : 0,
                  transform: revealed ? "translateY(0)" : "translateY(20px)",
                  transition: "all 0.7s cubic-bezier(0.16, 1, 0.3, 1)",
                  transitionDelay: `${i * 120}ms`,
                }}
              >
                <TiltCard className={`relative rounded-2xl border border-black/[0.06] bg-white ${isHero ? "p-10" : "p-7"} h-full group`}>
                  <span className={`absolute top-4 right-5 ${isHero ? "text-[96px]" : "text-[64px]"} font-black leading-none select-none text-brand-azure/[0.05] transition-colors duration-300 group-hover:text-brand-azure/[0.1]`}>
                    {step.number}
                  </span>
                  <div className="relative">
                    <div
                      className={`${isHero ? "w-14 h-14 rounded-2xl" : "w-10 h-10 rounded-xl"} flex items-center justify-center mb-5 transition-all duration-500 group-hover:shadow-lg group-hover:shadow-brand-core/20`}
                      style={{ background: "var(--gradient-brand)" }}
                    >
                      <Icon className={`${isHero ? "h-7 w-7" : "h-5 w-5"} text-white`} />
                    </div>
                    <h3 className={`${isHero ? "text-2xl" : "text-lg"} font-semibold text-foreground mb-2`}>{step.title}</h3>
                    <p className={`${isHero ? "text-base" : "text-sm"} text-muted-foreground leading-relaxed mb-5`}>{step.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {step.details.map((detail) => (
                        <span key={detail} className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#f1f5f9] text-[11px] font-medium text-[#64748b]">
                          <div className="w-1 h-1 rounded-full bg-brand-core" />
                          {detail}
                        </span>
                      ))}
                    </div>
                  </div>
                </TiltCard>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

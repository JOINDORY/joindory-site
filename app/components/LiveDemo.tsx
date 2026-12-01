"use client";

import { useState, useEffect, useRef } from "react";
import { FadeIn } from "./FadeIn";
import { DollarSign, Wrench, UserPlus, MessageSquare, CheckCircle2 } from "lucide-react";
import { useLocale } from "@/lib/i18n";

const eventIcons = [DollarSign, Wrench, DollarSign, UserPlus, MessageSquare, CheckCircle2];
const eventMeta = [
  { detail: "4521 Rue Saint-Denis, Unit 3A", amount: "$1,400", time: "2 min", iconBg: "#dcfce7", iconColor: "#22c55e" },
  { detail: "1845 Boul. Saint-Laurent, Unit 2B", amount: "", time: "8 min", iconBg: "#dbeafe", iconColor: "#2C91FF" },
  { detail: "312 Avenue du Parc, Unit 1A", amount: "$1,700", time: "14 min", iconBg: "#dcfce7", iconColor: "#22c55e" },
  { detail: "7890 Rue Sherbrooke E., Unit 4C", amount: "", time: "32 min", iconBg: "#ede9fe", iconColor: "#8b5cf6" },
  { detail: "4521 Rue Saint-Denis, Unit 6B", amount: "", time: "1 hr", iconBg: "#f1f5f9", iconColor: "#64748b" },
  { detail: "312 Avenue du Parc, Unit 3A", amount: "", time: "2 hr", iconBg: "#dcfce7", iconColor: "#22c55e" },
];

const t = {
  en: {
    label: "Product preview",
    headline1: "See it ",
    headline2: "in action.",
    description: "One dashboard for every door. Payments, maintenance tickets, and tenant updates, all in real time.",
    activity: "Activity",
    stats: [
      { label: "Collected today", value: "$4,500", change: "+$1,400" },
      { label: "Pending", value: "2 units", change: "Due in 3 days" },
      { label: "Tickets open", value: "1", change: "Avg. 1.2 days" },
    ],
    events: [
      { label: "Rent collected", amount: "$1,400" },
      { label: "Maintenance ticket opened", amount: "Leaking faucet" },
      { label: "Rent collected", amount: "$1,700" },
      { label: "New tenant assigned", amount: "Lease signed" },
      { label: "Tenant message", amount: "Renewal question" },
      { label: "Maintenance resolved", amount: "Heater fixed" },
    ],
    timeAgo: "ago",
  },
  fr: {
    label: "Aper\u00e7u du produit",
    headline1: "Voyez-le ",
    headline2: "en action.",
    description: "Un tableau de bord pour chaque porte. Paiements, billets d\u2019entretien et mises \u00e0 jour locataires, le tout en temps r\u00e9el.",
    activity: "Activit\u00e9",
    stats: [
      { label: "Collect\u00e9 aujourd\u2019hui", value: "4\u00a0500\u00a0$", change: "+1\u00a0400\u00a0$" },
      { label: "En attente", value: "2 unit\u00e9s", change: "D\u00fb dans 3 jours" },
      { label: "Billets ouverts", value: "1", change: "Moy. 1,2 jours" },
    ],
    events: [
      { label: "Loyer collect\u00e9", amount: "1\u00a0400\u00a0$" },
      { label: "Billet d\u2019entretien ouvert", amount: "Robinet qui fuit" },
      { label: "Loyer collect\u00e9", amount: "1\u00a0700\u00a0$" },
      { label: "Nouveau locataire assign\u00e9", amount: "Bail sign\u00e9" },
      { label: "Message du locataire", amount: "Question de renouvellement" },
      { label: "Entretien r\u00e9solu", amount: "Chauffage r\u00e9par\u00e9" },
    ],
    timeAgo: "",
  },
};

const timesFr = ["Il y a 2 min", "Il y a 8 min", "Il y a 14 min", "Il y a 32 min", "Il y a 1 h", "Il y a 2 h"];
const timesEn = ["2 min ago", "8 min ago", "14 min ago", "32 min ago", "1 hr ago", "2 hr ago"];

function AnimatedFeed({ locale }: { locale: "en" | "fr" }) {
  const [visibleCount, setVisibleCount] = useState(0);
  const [statsVisible, setStatsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const started = useRef(false);
  const text = t[locale];
  const times = locale === "fr" ? timesFr : timesEn;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          setStatsVisible(true);
          setTimeout(() => {
            let count = 0;
            const interval = setInterval(() => { count++; setVisibleCount(count); if (count >= text.events.length) clearInterval(interval); }, 400);
          }, 300);
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [text.events.length]);

  return (
    <div ref={ref} className="max-w-4xl mx-auto">
      <div className="rounded-2xl border border-black/[0.08] bg-white elevated overflow-hidden">
        <div className="flex items-center h-10 bg-[#f8fafc] border-b border-black/[0.06] px-4">
          <div className="flex gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-[#e2e8f0]" />
            <div className="w-2.5 h-2.5 rounded-full bg-[#e2e8f0]" />
            <div className="w-2.5 h-2.5 rounded-full bg-[#e2e8f0]" />
          </div>
          <div className="flex-1 flex items-center justify-center gap-4">
            <span className="text-[11px] text-[#94a3b8] select-none">{text.activity}</span>
          </div>
        </div>

        <div className="grid grid-cols-3 border-b border-black/[0.06]">
          {text.stats.map((stat, i) => (
            <div key={i} className={`p-4 transition-all duration-500 ${i < 2 ? "border-r border-black/[0.06]" : ""}`} style={{ opacity: statsVisible ? 1 : 0, transform: statsVisible ? "translateY(0)" : "translateY(8px)", transitionDelay: `${i * 100}ms` }}>
              <p className="text-[11px] text-[#94a3b8] mb-1">{stat.label}</p>
              <p className="text-lg font-semibold text-[#0a0a0a] tabular-nums">{stat.value}</p>
              <p className="text-[11px] text-[#22c55e] mt-0.5">{stat.change}</p>
            </div>
          ))}
        </div>

        <div>
          {text.events.map((event, i) => {
            const Icon = eventIcons[i];
            const meta = eventMeta[i];
            return (
              <div key={i} className="flex items-center gap-3 sm:gap-4 px-4 sm:px-5 py-3.5 border-b border-black/[0.04] last:border-0 transition-all duration-[600ms] ease-out hover:bg-[#f8fafc]" style={{ opacity: i < visibleCount ? 1 : 0, transform: i < visibleCount ? "translateX(0)" : "translateX(-20px)", transitionDelay: `${i * 60}ms` }}>
                <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0" style={{ backgroundColor: meta.iconBg }}>
                  <Icon className="w-3.5 h-3.5" style={{ color: meta.iconColor }} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[13px] font-medium text-[#0a0a0a]">{event.label}</p>
                  <p className="text-[11px] text-[#94a3b8] truncate">{meta.detail}</p>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-[13px] font-medium text-[#0a0a0a]">{event.amount}</p>
                  <p className="text-[11px] text-[#94a3b8]">{times[i]}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function LiveDemo() {
  const { locale } = useLocale();
  const text = t[locale];

  return (
    <section id="live-demo" className="relative py-section">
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
        <FadeIn><AnimatedFeed locale={locale} /></FadeIn>
      </div>
    </section>
  );
}

"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { FadeIn } from "./FadeIn";
import { useLocale } from "@/lib/i18n";

const t = {
  en: {
    label: "FAQ",
    headline1: "Got ",
    headline2: "questions?",
    description: "Everything you need to know about how Dory works, who it\u2019s for, and what happens after you join.",
    topics: "Topics",
    placeholder: "Pick a question to get started.",
    assistant: "Dory Assistant",
    faqs: [
      { question: "Where does Dory work?", answer: "Dory launches in Quebec and Ontario, with more provinces coming as we grow. We support jurisdiction-specific requirements for both provinces, including TAL and LTB processes, rent increase notices, and lease compliance." },
      { question: "How does rent reporting work for tenants?", answer: "When tenants pay rent on time through Dory, those on-time payments can be reported to help build their credit history. Tenants choose to opt in and provide explicit consent before any data is shared." },
      { question: "Do tenants have to opt in?", answer: "Yes. Rent reporting is entirely opt-in. Tenants provide explicit consent during onboarding and can withdraw at any time. No data is shared without their permission." },
      { question: "What payment methods can tenants use?", answer: "Tenants can pay by credit card, debit, cheque, or direct bank transfer. Dory supports every major payment method so you and your tenants can use whatever works." },
      { question: "How is rent paid out to me?", answer: "Rent payments are deposited directly into your bank account. You can track every payment, payout, and balance in your Dory dashboard." },
      { question: "What forms does Dory generate?", answer: "Dory generates the rental forms required in your jurisdiction, from rent increase notices to lease modifications and tenant board filings. Notice timing is calculated based on your lease term and province." },
      { question: "Can I import existing tenants and leases?", answer: "Yes. Add your properties and invite your tenants. They fill in their own details when they join, so setup takes minutes, not hours." },
      { question: "Is my tenant data secure?", answer: "Yes. Your data is encrypted and stored on servers in North America. We comply with Canadian privacy requirements and nothing is shared without explicit consent." },
      { question: "How much does it cost?", answer: "Dory's core features, including properties, tenants, payments, maintenance, chat, and tenant credit reporting, are free no matter how many doors you manage. Dory Pro, coming soon, adds advanced automation and reporting for landlords who want more. Founding members who join the waitlist lock in early access to Pro pricing." },
    ],
  },
  fr: {
    label: "FAQ",
    headline1: "Des ",
    headline2: "questions\u00a0?",
    description: "Tout ce que vous devez savoir sur le fonctionnement de Dory, pour qui c\u2019est fait et ce qui se passe apr\u00e8s votre inscription.",
    topics: "Sujets",
    placeholder: "Choisissez une question pour commencer.",
    assistant: "Assistant Dory",
    faqs: [
      { question: "O\u00f9 Dory est-il disponible\u00a0?", answer: "Dory sera lanc\u00e9 au Qu\u00e9bec et en Ontario. Nous supportons les exigences sp\u00e9cifiques \u00e0 chaque juridiction, incluant les processus du TAL et du LTB, les avis d\u2019augmentation de loyer et la conformit\u00e9 des baux." },
      { question: "Comment fonctionne la d\u00e9claration de loyer\u00a0?", answer: "Quand les locataires paient leur loyer \u00e0 temps via Dory, ces paiements \u00e0 temps peuvent \u00eatre d\u00e9clar\u00e9s pour aider \u00e0 b\u00e2tir leur historique de cr\u00e9dit. Les locataires choisissent de participer et donnent leur consentement explicite avant tout partage de donn\u00e9es." },
      { question: "Les locataires doivent-ils consentir\u00a0?", answer: "Oui. La d\u00e9claration de loyer est enti\u00e8rement sur consentement. Les locataires donnent leur consentement explicite lors de l\u2019inscription et peuvent le retirer \u00e0 tout moment. Aucune donn\u00e9e n\u2019est partag\u00e9e sans leur permission." },
      { question: "Quels modes de paiement les locataires peuvent-ils utiliser\u00a0?", answer: "Les locataires peuvent payer par carte de cr\u00e9dit, d\u00e9bit, ch\u00e8que ou virement bancaire direct. Dory supporte tous les principaux modes de paiement pour que vous et vos locataires puissiez utiliser ce qui vous convient." },
      { question: "Comment le loyer m\u2019est-il vers\u00e9\u00a0?", answer: "Les paiements de loyer sont d\u00e9pos\u00e9s directement dans votre compte bancaire. Vous pouvez suivre chaque paiement, versement et solde dans votre tableau de bord Dory." },
      { question: "Quels formulaires Dory g\u00e9n\u00e8re-t-il\u00a0?", answer: "Dory g\u00e9n\u00e8re les formulaires de location requis dans votre juridiction, des avis d\u2019augmentation de loyer aux modifications de bail et aux d\u00e9p\u00f4ts au tribunal. Le calendrier des avis est calcul\u00e9 selon votre terme de bail et votre province." },
      { question: "Puis-je importer mes locataires et baux existants\u00a0?", answer: "Oui. Ajoutez vos propri\u00e9t\u00e9s et invitez vos locataires. Ils remplissent leurs propres d\u00e9tails en s\u2019inscrivant, donc la configuration prend des minutes, pas des heures." },
      { question: "Les donn\u00e9es de mes locataires sont-elles s\u00e9curis\u00e9es\u00a0?", answer: "Oui. Vos donn\u00e9es sont chiffr\u00e9es et stock\u00e9es sur des serveurs en Am\u00e9rique du Nord. Nous respectons les exigences canadiennes en mati\u00e8re de vie priv\u00e9e et rien n\u2019est partag\u00e9 sans consentement explicite." },
      { question: "Combien \u00e7a co\u00fbte\u00a0?", answer: "Dory est gratuit pour les propri\u00e9taires de 1 \u00e0 5 portes. Les paliers payants d\u00e9bloquent plus de portes et des fonctionnalit\u00e9s avanc\u00e9es. Les membres fondateurs qui s\u2019inscrivent sur la liste d\u2019attente verrouillent le prix de lancement." },
    ],
  },
};

function useTypewriter(text: string, active: boolean, speed = 12) {
  const [displayed, setDisplayed] = useState("");
  const [done, setDone] = useState(false);
  const [prevInput, setPrevInput] = useState({ text, active });

  if (prevInput.text !== text || prevInput.active !== active) {
    setPrevInput({ text, active });
    setDisplayed("");
    setDone(false);
  }

  useEffect(() => {
    if (!active) return;
    let i = 0;
    const interval = setInterval(() => {
      i++;
      setDisplayed(text.slice(0, i));
      if (i >= text.length) { setDone(true); clearInterval(interval); }
    }, speed);
    return () => clearInterval(interval);
  }, [text, active, speed]);

  return { displayed, done };
}

function FAQTerminal({ locale }: { locale: "en" | "fr" }) {
  const ref = useRef<HTMLDivElement>(null);
  const [revealed, setRevealed] = useState(false);
  const [selected, setSelected] = useState(-1);
  const text = t[locale];
  const faqs = text.faqs;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setSelected(0); observer.disconnect(); } },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setRevealed(true); observer.disconnect(); } },
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const activeAnswer = selected >= 0 ? faqs[selected].answer : "";
  const activeQuestion = selected >= 0 ? faqs[selected].question : "";
  const { displayed, done } = useTypewriter(activeAnswer, selected >= 0);

  const handleSelect = useCallback((i: number) => {
    setSelected(-1);
    requestAnimationFrame(() => setSelected(i));
  }, []);

  return (
    <div ref={ref} className="max-w-4xl mx-auto">
      <div className="rounded-2xl border border-black/[0.08] bg-white elevated overflow-hidden" style={{ opacity: revealed ? 1 : 0, transform: revealed ? "translateY(0)" : "translateY(20px)", transition: "all 0.8s cubic-bezier(0.16, 1, 0.3, 1)" }}>
        <div className="flex items-center h-10 bg-[#f8fafc] border-b border-black/[0.06] px-4">
          <div className="flex gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-[#e2e8f0]" />
            <div className="w-2.5 h-2.5 rounded-full bg-[#e2e8f0]" />
            <div className="w-2.5 h-2.5 rounded-full bg-[#e2e8f0]" />
          </div>
          <span className="flex-1 text-center text-[11px] text-[#94a3b8] select-none">{text.assistant}</span>
          <div className="w-14" />
        </div>

        <div className="flex flex-col md:flex-row min-h-[340px]">
          <div className="md:w-[280px] border-b md:border-b-0 md:border-r border-black/[0.06] overflow-y-auto">
            <p className="text-[10px] font-medium text-[#94a3b8] uppercase tracking-wider px-4 pt-4 pb-2">{text.topics}</p>
            <div className="pb-2">
              {faqs.map((faq, i) => (
                <button key={i} onClick={() => handleSelect(i)} className={`w-full text-left px-4 py-2.5 flex items-center gap-2.5 transition-colors ${selected === i ? "bg-[#f1f5f9] text-[#0a0a0a]" : "text-[#64748b] hover:bg-[#f8fafc] hover:text-[#0a0a0a]"}`}>
                  <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${selected === i ? "bg-brand-azure" : "bg-[#d1d5db]"}`} />
                  <span className="text-[13px] leading-snug">{faq.question}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="flex-1 p-5 text-[13px] leading-relaxed">
            {selected >= 0 ? (
              <div className="space-y-4">
                <div className="flex justify-end">
                  <div className="bg-[#f1f5f9] rounded-2xl rounded-tr-md px-4 py-2.5 max-w-[85%]">
                    <p className="text-[13px] text-[#0a0a0a]">{activeQuestion}</p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <div className="w-6 h-6 rounded-full bg-gradient-to-br from-brand-azure to-brand-core flex items-center justify-center shrink-0 mt-0.5">
                    <span className="text-[10px] font-bold text-white">D</span>
                  </div>
                  <div className="text-[#0a0a0a] text-[13px] leading-relaxed pt-0.5">
                    {displayed}
                    <span className={`inline-block w-[7px] h-[15px] bg-brand-azure ml-0.5 align-middle ${done ? "animate-blink" : ""}`} />
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex items-center justify-center h-full text-[#94a3b8] text-[13px]">{text.placeholder}</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export function FAQ() {
  const { locale } = useLocale();
  const text = t[locale];

  return (
    <section id="faq" className="relative py-section" style={{ background: "linear-gradient(180deg, #f6f8fb 0%, #f6f8fb 75%, #4DB2FE 100%)" }}>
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
        <FadeIn><FAQTerminal locale={locale} /></FadeIn>
      </div>
    </section>
  );
}

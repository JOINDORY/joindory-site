"use client";

import { useEffect } from "react";
import { useLocale } from "@/lib/i18n";
import { Nav } from "../components/Nav";
import { Footer } from "../components/Footer";
import { NoiseTexture } from "../components/NoiseTexture";

export default function PrivacyPage() {
  const { locale } = useLocale();

  useEffect(() => {
    document.title =
      locale === "fr"
        ? "Politique de confidentialité - Dory"
        : "Privacy Policy - Dory";
  }, [locale]);

  if (locale === "fr") {
    return (
      <>
        <NoiseTexture />
        <Nav />
        <main
          className="relative pt-32 pb-20"
          style={{
            background: "linear-gradient(180deg, #f6f8fb 0%, white 40%)",
          }}
        >
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 80% 50% at 50% 0%, rgba(44, 145, 255, 0.08), transparent)",
            }}
          />
          <div className="mx-auto max-w-3xl px-6">
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-2">
              Politique de confidentialité
            </h1>
            <p className="text-sm text-muted-foreground mb-12">
              Dernière mise à jour : 5 mai 2026
            </p>

            <div className="prose-legal space-y-10 text-[15px] leading-relaxed text-foreground/90">
              <section>
                <h2 className="text-lg font-semibold mb-3">
                  1. Qui nous sommes
                </h2>
                <p>
                  Dory («&nbsp;nous&nbsp;», «&nbsp;notre&nbsp;» ou
                  «&nbsp;nos&nbsp;») exploite le site Web joindory.com. Cette
                  politique de confidentialité explique quels renseignements
                  personnels nous recueillons, comment nous les utilisons et
                  quels sont vos droits en vertu de la Loi sur la protection des
                  renseignements personnels et les documents électroniques
                  (LPRPDE) et de la Loi modernisant des dispositions législatives
                  en matière de protection des renseignements personnels du
                  Québec (Loi 25).
                </p>
              </section>

              <section>
                <h2 className="text-lg font-semibold mb-3">
                  2. Responsable de la protection des renseignements personnels
                </h2>
                <p>
                  La personne responsable de la protection des renseignements
                  personnels chez Dory est joignable à{" "}
                  <a
                    href="mailto:info@joindory.com"
                    className="underline underline-offset-2 hover:text-foreground transition-colors"
                  >
                    info@joindory.com
                  </a>
                  . Cette personne supervise la conformité aux lois applicables
                  en matière de protection de la vie privée, y compris la Loi
                  québécoise sur la protection des renseignements personnels dans
                  le secteur privé.
                </p>
              </section>

              <section>
                <h2 className="text-lg font-semibold mb-3">
                  3. Ce que nous collectons
                </h2>
                <h3 className="text-[15px] font-medium mb-2 mt-4">
                  Données du formulaire d'inscription à la liste d'attente
                </h3>
                <p>
                  Lorsque vous vous inscrivez à la liste d'attente, nous
                  recueillons votre nom, votre adresse courriel, votre ville,
                  votre rôle (propriétaire, locataire, les deux, ou autre), le
                  nombre de logements que vous gérez (le cas échéant) et tout
                  commentaire libre que vous fournissez.
                </p>

                <h3 className="text-[15px] font-medium mb-2 mt-4">
                  Témoins de connexion et pixels de suivi
                </h3>
                <p>
                  Nous utilisons des témoins de connexion et des technologies
                  similaires pour comprendre comment les visiteurs interagissent
                  avec le site. Vous pouvez gérer vos préférences en matière de
                  témoins par l'intermédiaire de la bannière de consentement
                  affichée lors de votre première visite.
                </p>
              </section>

              <section>
                <h2 className="text-lg font-semibold mb-3">
                  4. Comment nous utilisons vos renseignements
                </h2>
                <ul className="list-disc pl-5 space-y-2">
                  <li>
                    Vous envoyer des mises à jour sur le produit et des
                    communications d'accès anticipé
                  </li>
                  <li>Planifier notre lancement et améliorer le produit</li>
                  <li>
                    Mesurer le trafic du site et la performance publicitaire
                  </li>
                </ul>
                <p className="mt-3">
                  Nous ne vendons pas vos renseignements personnels. Nous
                  n'utilisons pas vos données à des fins de prise de décision
                  automatisée ou de profilage.
                </p>
              </section>

              <section>
                <h2 className="text-lg font-semibold mb-3">
                  5. Avec qui nous partageons vos données
                </h2>
                <ul className="list-disc pl-5 space-y-2">
                  <li>
                    <strong>Resend</strong> — livraison de courriels pour les
                    confirmations d'inscription à la liste d'attente et les mises
                    à jour
                  </li>
                  <li>
                    <strong>Meta (Facebook)</strong> — mesure publicitaire via le
                    pixel Meta, sous réserve de votre consentement aux témoins
                  </li>
                  <li>
                    <strong>Google</strong> — mesure publicitaire, sous réserve
                    de votre consentement aux témoins
                  </li>
                </ul>
                <p className="mt-3">
                  Ces fournisseurs traitent les données en notre nom et sont liés
                  par leurs propres politiques de confidentialité. Nous ne
                  partageons vos renseignements avec aucun autre tiers.
                </p>
              </section>

              <section>
                <h2 className="text-lg font-semibold mb-3">
                  6. Stockage et sécurité
                </h2>
                <p>
                  Vos données sont stockées sur des serveurs en Amérique du Nord.
                  Nous prenons des mesures raisonnables pour protéger vos
                  renseignements contre tout accès non autorisé, perte ou
                  utilisation abusive.
                </p>
              </section>

              <section>
                <h2 className="text-lg font-semibold mb-3">7. Conservation</h2>
                <p>
                  Nous conservons les données de la liste d'attente aussi
                  longtemps que nécessaire pour communiquer avec vous au sujet de
                  Dory. Vous pouvez demander la suppression de vos données à tout
                  moment en nous contactant (voir ci-dessous).
                </p>
              </section>

              <section>
                <h2 className="text-lg font-semibold mb-3">8. Vos droits</h2>
                <p>
                  En vertu de la LPRPDE et de la Loi 25 du Québec, vous avez le
                  droit de :
                </p>
                <ul className="list-disc pl-5 space-y-2 mt-3">
                  <li>
                    Accéder aux renseignements personnels que nous détenons à
                    votre sujet
                  </li>
                  <li>
                    Demander la correction de renseignements inexacts
                  </li>
                  <li>
                    Demander la suppression de vos renseignements personnels
                  </li>
                  <li>
                    Retirer votre consentement aux communications futures
                  </li>
                  <li>
                    Déposer une plainte auprès du Commissariat à la protection de
                    la vie privée du Canada ou de la Commission d'accès à
                    l'information du Québec
                  </li>
                </ul>
                <p className="mt-3">
                  Pour exercer l'un de ces droits, écrivez-nous à{" "}
                  <a
                    href="mailto:info@joindory.com"
                    className="underline underline-offset-2 hover:text-foreground transition-colors"
                  >
                    info@joindory.com
                  </a>
                  . Nous répondrons dans un délai de 30 jours.
                </p>
              </section>

              <section>
                <h2 className="text-lg font-semibold mb-3">
                  9. Modifications
                </h2>
                <p>
                  Nous pouvons mettre à jour cette politique de confidentialité
                  de temps à autre. La date de «&nbsp;Dernière mise à
                  jour&nbsp;» en haut de la page reflète la révision la plus
                  récente. Nous vous encourageons à consulter cette page
                  périodiquement.
                </p>
              </section>

              <section>
                <h2 className="text-lg font-semibold mb-3">10. Contact</h2>
                <p>
                  Pour toute question relative à la protection de la vie privée
                  ou pour exercer vos droits, contactez-nous à{" "}
                  <a
                    href="mailto:info@joindory.com"
                    className="underline underline-offset-2 hover:text-foreground transition-colors"
                  >
                    info@joindory.com
                  </a>
                  .
                </p>
              </section>
            </div>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <NoiseTexture />
      <Nav />
      <main
        className="relative pt-32 pb-20"
        style={{
          background: "linear-gradient(180deg, #f6f8fb 0%, white 40%)",
        }}
      >
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 80% 50% at 50% 0%, rgba(44, 145, 255, 0.08), transparent)",
          }}
        />
        <div className="mx-auto max-w-3xl px-6">
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-2">
            Privacy Policy
          </h1>
          <p className="text-sm text-muted-foreground mb-12">
            Last updated: May 5, 2026
          </p>

          <div className="prose-legal space-y-10 text-[15px] leading-relaxed text-foreground/90">
            <section>
              <h2 className="text-lg font-semibold mb-3">1. Who We Are</h2>
              <p>
                Dory (&quot;we,&quot; &quot;us,&quot; or &quot;our&quot;)
                operates the joindory.com website. This Privacy Policy explains
                what personal information we collect, how we use it, and your
                rights under the Personal Information Protection and Electronic
                Documents Act (PIPEDA) and Quebec&apos;s Act respecting the
                protection of personal information in the private sector (Law
                25).
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold mb-3">
                2. Person Responsible for Personal Information
              </h2>
              <p>
                The person responsible for the protection of personal
                information at Dory is reachable at{" "}
                <a
                  href="mailto:info@joindory.com"
                  className="underline underline-offset-2 hover:text-foreground transition-colors"
                >
                  info@joindory.com
                </a>
                . This person oversees compliance with applicable privacy
                legislation, including Quebec&apos;s Act respecting the
                protection of personal information in the private sector.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold mb-3">
                3. What We Collect
              </h2>
              <h3 className="text-[15px] font-medium mb-2 mt-4">
                Waitlist form data
              </h3>
              <p>
                When you join the waitlist we collect your name, email address,
                city, role (landlord, tenant, both, or other), number of doors
                you manage (if applicable), and any free-text feedback you
                provide.
              </p>

              <h3 className="text-[15px] font-medium mb-2 mt-4">
                Cookies and tracking pixels
              </h3>
              <p>
                We use cookies and similar technologies to understand how
                visitors interact with the site. You can manage your cookie
                preferences through the consent banner displayed on your first
                visit.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold mb-3">
                4. How We Use Your Information
              </h2>
              <ul className="list-disc pl-5 space-y-2">
                <li>
                  Send you product updates and early-access communications
                </li>
                <li>Plan our launch and improve the product</li>
                <li>Measure site traffic and advertising performance</li>
              </ul>
              <p className="mt-3">
                We do not sell your personal information. We do not use your
                data for automated decision-making or profiling.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold mb-3">
                5. Who We Share Data With
              </h2>
              <ul className="list-disc pl-5 space-y-2">
                <li>
                  <strong>Resend</strong>: email delivery for waitlist
                  confirmations and updates
                </li>
                <li>
                  <strong>Meta (Facebook)</strong>: advertising measurement via
                  the Meta Pixel, subject to your cookie consent
                </li>
                <li>
                  <strong>Google</strong>: advertising measurement, subject to
                  your cookie consent
                </li>
              </ul>
              <p className="mt-3">
                These providers process data on our behalf and are bound by
                their own privacy policies. We do not share your information
                with any other third parties.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold mb-3">
                6. Storage and Security
              </h2>
              <p>
                Your data is stored on servers in North America. We take
                reasonable measures to protect your information from
                unauthorized access, loss, or misuse.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold mb-3">7. Retention</h2>
              <p>
                We retain waitlist data for as long as it is needed to
                communicate with you about Dory. You can request deletion of
                your data at any time by contacting us (see below).
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold mb-3">8. Your Rights</h2>
              <p>Under PIPEDA and Quebec Law 25, you have the right to:</p>
              <ul className="list-disc pl-5 space-y-2 mt-3">
                <li>Access the personal information we hold about you</li>
                <li>Request correction of inaccurate information</li>
                <li>Request deletion of your personal information</li>
                <li>Withdraw consent for future communications</li>
                <li>
                  File a complaint with the Office of the Privacy Commissioner
                  of Canada or the Commission d&apos;accès à l&apos;information
                  du Québec
                </li>
              </ul>
              <p className="mt-3">
                To exercise any of these rights, email us at{" "}
                <a
                  href="mailto:info@joindory.com"
                  className="underline underline-offset-2 hover:text-foreground transition-colors"
                >
                  info@joindory.com
                </a>
                . We will respond within 30 days.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold mb-3">
                9. Changes to This Policy
              </h2>
              <p>
                We may update this Privacy Policy from time to time. The
                &quot;Last updated&quot; date at the top reflects the most
                recent revision. We encourage you to review this page
                periodically.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold mb-3">10. Contact</h2>
              <p>
                For privacy-related questions or to exercise your rights,
                contact us at{" "}
                <a
                  href="mailto:info@joindory.com"
                  className="underline underline-offset-2 hover:text-foreground transition-colors"
                >
                  info@joindory.com
                </a>
                .
              </p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

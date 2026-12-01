"use client";

import { Nav } from "../components/Nav";
import { Footer } from "../components/Footer";
import { NoiseTexture } from "../components/NoiseTexture";
import { useLocale } from "@/lib/i18n";
import Link from "next/link";

function EnglishContent() {
  return (
    <>
      <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-2">
        Terms of Service
      </h1>
      <p className="text-sm text-muted-foreground mb-12">
        Last updated: May 5, 2026
      </p>

      <div className="prose-legal space-y-10 text-[15px] leading-relaxed text-foreground/90">
        <section>
          <h2 className="text-lg font-semibold mb-3">1. Scope</h2>
          <p>
            These Terms govern use of the joindory.com website and waitlist.
            The site is a pre-launch marketing page. Features described reflect
            planned functionality and may change.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold mb-3">
            2. Waitlist and Data Collection
          </h2>
          <p>
            When you join the waitlist you provide your name, email address,
            city, role, and optionally the number of doors you manage and
            free-text feedback. See our{" "}
            <Link
              href="/privacy"
              className="underline underline-offset-2 hover:text-foreground transition-colors"
            >
              Privacy Policy
            </Link>{" "}
            for details on how that information is handled.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold mb-3">3. Eligibility</h2>
          <p>You must be at least 18 years old to use this site.</p>
        </section>

        <section>
          <h2 className="text-lg font-semibold mb-3">
            4. Intellectual Property
          </h2>
          <p>
            All content on joindory.com is owned by Dory or its licensors and
            is protected by Canadian and international intellectual property
            laws. You may not reproduce, distribute, or create derivative works
            from any content on this site without prior written permission.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold mb-3">
            5. Disclaimer of Warranties
          </h2>
          <p>
            This site is provided &quot;as is.&quot; Dory makes no warranty of
            uninterrupted or error-free service. Product features described on
            this site, including credit-building and rent reporting, reflect
            planned functionality. Dory makes no guarantee of availability,
            timeline, or specific outcomes.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold mb-3">
            6. Limitation of Liability
          </h2>
          <p>
            To the maximum extent permitted by applicable law, Dory is not
            liable for any indirect, incidental, special, consequential, or
            punitive damages arising from your use of or inability to use this
            site or the information contained on it.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold mb-3">7. Governing Law</h2>
          <p>
            These Terms are governed by the laws of the Province of Quebec and
            the federal laws of Canada applicable therein. You agree to submit
            to the exclusive jurisdiction of the courts of Quebec for any
            dispute arising from these Terms or your use of this site.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold mb-3">8. Changes</h2>
          <p>
            Dory may update these Terms at any time. The &quot;Last
            updated&quot; date at the top of this page reflects the most recent
            revision. Continued use of the site after changes are posted
            constitutes acceptance of the updated Terms.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold mb-3">9. Contact</h2>
          <p>
            For questions about these Terms, contact us at{" "}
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
    </>
  );
}

function FrenchContent() {
  return (
    <>
      <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-2">
        Conditions d&apos;utilisation
      </h1>
      <p className="text-sm text-muted-foreground mb-12">
        Derni&egrave;re mise &agrave; jour : 5 mai 2026
      </p>

      <div className="prose-legal space-y-10 text-[15px] leading-relaxed text-foreground/90">
        <section>
          <h2 className="text-lg font-semibold mb-3">1. Port&eacute;e</h2>
          <p>
            Les pr&eacute;sentes Conditions r&eacute;gissent l&apos;utilisation du site
            joindory.com et de la liste d&apos;attente. Ce site est une page
            marketing de pr&eacute;lancement. Les fonctionnalit&eacute;s d&eacute;crites refl&egrave;tent
            les fonctionnalit&eacute;s pr&eacute;vues et peuvent &ecirc;tre modifi&eacute;es.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold mb-3">
            2. Liste d&apos;attente et collecte de donn&eacute;es
          </h2>
          <p>
            Lorsque vous vous inscrivez &agrave; la liste d&apos;attente, vous
            fournissez votre nom, votre adresse courriel, votre ville, votre
            r&ocirc;le, et optionnellement le nombre de logements que vous g&eacute;rez ainsi
            qu&apos;un commentaire libre. Consultez notre{" "}
            <Link
              href="/privacy"
              className="underline underline-offset-2 hover:text-foreground transition-colors"
            >
              Politique de confidentialit&eacute;
            </Link>{" "}
            pour en savoir plus sur la fa&ccedil;on dont ces informations sont
            trait&eacute;es.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold mb-3">3. Admissibilit&eacute;</h2>
          <p>Vous devez avoir au moins 18 ans pour utiliser ce site.</p>
        </section>

        <section>
          <h2 className="text-lg font-semibold mb-3">
            4. Propri&eacute;t&eacute; intellectuelle
          </h2>
          <p>
            Tout le contenu de joindory.com appartient &agrave; Dory ou &agrave; ses
            conc&eacute;dants de licence et est prot&eacute;g&eacute; par les lois canadiennes et
            internationales en mati&egrave;re de propri&eacute;t&eacute; intellectuelle. Vous ne
            pouvez pas reproduire, distribuer ni cr&eacute;er des &oelig;uvres d&eacute;riv&eacute;es &agrave;
            partir du contenu de ce site sans autorisation &eacute;crite pr&eacute;alable.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold mb-3">
            5. Exclusion de garanties
          </h2>
          <p>
            Ce site est fourni &laquo;&nbsp;tel quel&nbsp;&raquo;. Dory ne
            garantit pas un service ininterrompu ou sans erreur. Les
            fonctionnalit&eacute;s d&eacute;crites sur ce site, notamment la constitution
            d&apos;un historique de cr&eacute;dit et le signalement des paiements de
            loyer, refl&egrave;tent des fonctionnalit&eacute;s pr&eacute;vues. Dory ne garantit pas
            leur disponibilit&eacute;, leur calendrier de mise en &oelig;uvre ni leurs
            r&eacute;sultats sp&eacute;cifiques.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold mb-3">
            6. Limitation de responsabilit&eacute;
          </h2>
          <p>
            Dans toute la mesure permise par la loi applicable, Dory
            n&apos;est pas responsable des dommages indirects, accessoires,
            sp&eacute;ciaux, cons&eacute;cutifs ou punitifs d&eacute;coulant de votre utilisation ou
            de votre impossibilit&eacute; d&apos;utiliser ce site ou les informations
            qu&apos;il contient.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold mb-3">7. Loi applicable</h2>
          <p>
            Les pr&eacute;sentes Conditions sont r&eacute;gies par les lois de la province de
            Qu&eacute;bec et les lois f&eacute;d&eacute;rales du Canada qui s&apos;y appliquent.
            Vous acceptez de vous soumettre &agrave; la comp&eacute;tence exclusive des
            tribunaux du Qu&eacute;bec pour tout litige d&eacute;coulant des pr&eacute;sentes
            Conditions ou de votre utilisation de ce site.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold mb-3">8. Modifications</h2>
          <p>
            Dory peut mettre &agrave; jour les pr&eacute;sentes Conditions &agrave; tout moment. La
            date de &laquo;&nbsp;Derni&egrave;re mise &agrave; jour&nbsp;&raquo; en haut de
            cette page indique la r&eacute;vision la plus r&eacute;cente. L&apos;utilisation
            continue du site apr&egrave;s la publication des modifications vaut
            acceptation des Conditions mises &agrave; jour.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold mb-3">9. Contact</h2>
          <p>
            Pour toute question concernant les pr&eacute;sentes Conditions,
            contactez-nous &agrave;{" "}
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
    </>
  );
}

export default function TermsPage() {
  const { locale } = useLocale();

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
          {locale === "fr" ? <FrenchContent /> : <EnglishContent />}
        </div>
      </main>
      <Footer />
    </>
  );
}

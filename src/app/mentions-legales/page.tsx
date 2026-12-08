import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import Section from "@/components/Section";
import { buildMetadata } from "@/lib/seo";
import { BUSINESS, LEGAL_ENTITY } from "@/lib/constants";
import { getBreadcrumbSchema } from "@/lib/schema";
import { EmailIcon, PhoneIcon } from "@/components/icons";

const path = "/mentions-legales";

export const metadata: Metadata = buildMetadata({
  title: "Mentions légales | IJF Taxi Vaulx-en-Velin",
  description:
    "Mentions légales du site taxi-vaulx-en-velin.fr : éditeur, hébergement, propriété intellectuelle et protection des données personnelles.",
  path,
});

export default function Page() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Accueil", path: "/" },
          { name: "Mentions légales", path },
        ])}
      />

      <PageHero
        h1="Mentions légales"
        subtitle="Informations légales relatives à l'édition et à l'hébergement du site taxi-vaulx-en-velin.fr."
        breadcrumbs={[
          { name: "Accueil", href: "/" },
          { name: "Mentions légales", href: path },
        ]}
        showActions={false}
      />

      <Section>
        <div className="max-w-3xl space-y-8 text-sm leading-relaxed text-foreground/80">
          <div>
            <h2 className="mb-2 text-lg font-bold text-white">1. Éditeur du site</h2>
            <p>
              {`Le site taxi-vaulx-en-velin.fr (le « Site ») est édité par la société ${LEGAL_ENTITY.companyName}, exploitant sous l'enseigne ${BUSINESS.name}, titulaire de la licence de taxi Lyon ${BUSINESS.license} délivrée par la ${BUSINESS.licenseAuthority}.`}
            </p>
            <ul className="mt-3 space-y-1">
              <li>Forme juridique : {LEGAL_ENTITY.legalForm}</li>
              <li>Siège social : {LEGAL_ENTITY.registeredAddress}</li>
              <li>SIREN : {LEGAL_ENTITY.siren}</li>
              <li>SIRET : {LEGAL_ENTITY.siret}</li>
              <li>Immatriculation : {LEGAL_ENTITY.rcs}</li>
              <li>N° TVA intracommunautaire : {LEGAL_ENTITY.vat}</li>
              <li>Code NAF/APE : {LEGAL_ENTITY.nafCode} (Transports de voyageurs par taxis)</li>
              <li>Directeur de la publication : {LEGAL_ENTITY.director}</li>
            </ul>
            <div className="mt-4 flex flex-wrap gap-2.5">
              <a
                href={BUSINESS.phoneHref}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#0052D4] via-[#0088FF] to-[#00C6FF] px-4 py-2.5 text-sm font-bold text-white shadow-lg shadow-[#0088FF]/25"
              >
                <PhoneIcon className="h-4 w-4" />
                {BUSINESS.phoneDisplay}
              </a>
              <a
                href={BUSINESS.emailHref}
                className="inline-flex items-center gap-2 rounded-xl border border-border-subtle bg-surface px-4 py-2.5 text-sm font-bold text-foreground/80"
              >
                <EmailIcon className="h-4 w-4" />
                Nous contacter par e-mail
              </a>
            </div>
          </div>

          <div>
            <h2 className="mb-2 text-lg font-bold text-white">2. Hébergement du site</h2>
            <p>
              {`Le Site est hébergé par ${LEGAL_ENTITY.hostName}, dont le siège est situé au ${LEGAL_ENTITY.hostAddress}.`}
            </p>
          </div>

          <div>
            <h2 className="mb-2 text-lg font-bold text-white">3. Activité réglementée</h2>
            <p>
              {`${LEGAL_ENTITY.companyName} exerce une activité de transport public particulier de personnes (taxi) réglementée, sous licence de taxi ${BUSINESS.license}, délivrée par la ${BUSINESS.licenseAuthority}. ${BUSINESS.licenseZoneText}`}
            </p>
          </div>

          <div>
            <h2 className="mb-2 text-lg font-bold text-white">4. Propriété intellectuelle</h2>
            <p>
              {`L'ensemble des contenus présents sur le Site (textes, logo, illustrations, structure, arborescence) est protégé au titre du droit d'auteur et reste la propriété exclusive de ${LEGAL_ENTITY.companyName}, sauf mention contraire. Toute reproduction, représentation, modification ou diffusion, totale ou partielle, de ces éléments, par quelque procédé que ce soit, sans autorisation écrite préalable, est interdite et constitutive de contrefaçon.`}
            </p>
          </div>

          <div>
            <h2 className="mb-2 text-lg font-bold text-white">5. Données personnelles et RGPD</h2>
            <p>
              {`Les informations transmises via le téléphone, WhatsApp, e-mail ou tout formulaire de contact (nom, coordonnées, adresse de prise en charge, informations relatives à un transport médical prescrit) sont collectées par ${LEGAL_ENTITY.companyName} et utilisées exclusivement pour la gestion de votre réservation et, le cas échéant, la facturation à l'Assurance Maladie dans le cadre d'un transport conventionné. Ces données ne sont ni vendues, ni cédées à des tiers à des fins commerciales et sont conservées pour la durée nécessaire à la gestion de la relation commerciale et aux obligations légales et comptables applicables.`}
            </p>
            <p className="mt-2">
              Conformément au Règlement Général sur la Protection des Données (RGPD — Règlement
              (UE) 2016/679) et à la loi « Informatique et Libertés » du 6 janvier 1978 modifiée,
              vous disposez d&apos;un droit d&apos;accès, de rectification, de suppression, de
              limitation et d&apos;opposition au traitement de vos données personnelles. Vous
              pouvez exercer ces droits en{" "}
              <a href={BUSINESS.emailHref} className="text-[#00C6FF] hover:underline">
                contactant {LEGAL_ENTITY.companyName} par e-mail
              </a>{" "}
              {`ou par téléphone au ${BUSINESS.phoneDisplay}. Vous disposez également du droit d'introduire une réclamation auprès de la Commission Nationale de l'Informatique et des Libertés (CNIL).`}
            </p>
          </div>

          <div>
            <h2 className="mb-2 text-lg font-bold text-white">6. Cookies</h2>
            <p>
              Le Site peut utiliser des cookies techniques strictement nécessaires à son bon
              fonctionnement (navigation, mémorisation de préférences d&apos;affichage). Aucun
              cookie publicitaire, de mesure d&apos;audience tierce ou de traçage à des fins
              commerciales n&apos;est déposé sans votre consentement préalable, conformément à la
              réglementation applicable.
            </p>
          </div>

          <div>
            <h2 className="mb-2 text-lg font-bold text-white">7. Limitation de responsabilité</h2>
            <p>
              {`Les informations diffusées sur le Site (zones desservies, délais de trajet, distances) sont données à titre indicatif et peuvent être modifiées sans préavis. Elles ne sauraient engager la responsabilité de ${LEGAL_ENTITY.companyName} en cas d'erreur, d'omission, ou de conditions de circulation exceptionnelles affectant un trajet.`}
            </p>
          </div>

          <div>
            <h2 className="mb-2 text-lg font-bold text-white">8. Droit applicable</h2>
            <p>
              Le présent Site et les présentes mentions légales sont soumis au droit français.
              Tout litige relatif à leur interprétation ou à leur exécution relève des
              juridictions françaises compétentes, sauf disposition légale impérative contraire
              applicable aux consommateurs.
            </p>
          </div>
        </div>
      </Section>
    </>
  );
}

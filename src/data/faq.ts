import { faqItemSchema, type FaqItem } from "@/types/content";
import { z } from "zod";

export const faqItems: FaqItem[] = z.array(faqItemSchema).parse([
  {
    slug: "boete-energielabel",
    question: "Wat kost het als ik geen energielabel heb bij verkoop of verhuur?",
    answer:
      "Sinds 1 januari 2026 zijn de boetes verhoogd naar €550 per woning voor particulieren en €1.100 voor rechtspersonen. Ook het ontbreken van de labelvermelding in de verkoop- of verhuuradvertentie is beboetbaar. De Inspectie Leefomgeving en Transport (ILT) controleert hier actief op, onder meer via overdrachtsgegevens en de EP-Online-database.",
  },
  {
    slug: "wanneer-verplicht",
    question: "Wanneer ben ik verplicht een energielabel te hebben?",
    answer:
      "Een energielabel is wettelijk verplicht bij verkoop, verhuur en oplevering van nieuwbouw. Vanaf juli 2026 geldt de verplichting ook bij renovatie en bij gebruik van een gebouw door overheidsinstanties.",
  },
  {
    slug: "geldigheid-label",
    question: "Hoe lang is een energielabel geldig?",
    answer:
      "Een energielabel is 10 jaar geldig vanaf het moment dat het is geregistreerd in EP-Online, de landelijke database van RVO. Pas na registratie is het label rechtsgeldig.",
  },
  {
    slug: "nieuwe-rekenmethodiek-2026",
    question: "Wat verandert er per 29 mei 2026 aan het energielabel?",
    answer:
      "Per 29 mei 2026 treedt de nieuwe rekenmethodiek NTA 8800:2025 in werking, voortvloeiend uit de Europese richtlijn EPBD IV. Nieuwe indicatoren zoals het berekende jaarlijkse energiegebruik en de operationele broeikasgasemissies verschijnen op het label, er komt een nieuwe topklasse A0 bij, en de vrijstelling voor monumenten vervalt.",
  },
  {
    slug: "label-e-f-g",
    question: "Moet ik mijn woning verbeteren als ik label E, F of G heb?",
    answer:
      "Woningen met energielabel E, F of G moeten uiterlijk in 2029 minimaal energielabel D behalen. Voor monumenten geldt deze uitfaseringsplicht niet, ook al vervalt voor hen wel de vrijstelling van de labelplicht zelf.",
  },
  {
    slug: "nhg-bouwkundige-keuring",
    question: "Wanneer is een bouwkundige keuring verplicht voor NHG?",
    answer:
      "Bij National Hypotheek Garantie (NHG) is een bouwkundige keuring vaak verplicht wanneer de taxateur inschat dat achterstallig onderhoud meer dan 10% van de marktwaarde bedraagt, bij een ouderdomsclausule in de koopovereenkomst, of bij een taxatierapport met bouwkundige voorbehouden. Het rapport moet dan voldoen aan de richtlijn NHG V&N 2026-1.",
  },
  {
    slug: "kosten-bouwkundige-keuring",
    question: "Wat kost een bouwkundige keuring?",
    answer:
      "Een bouwkundige keuring kost gemiddeld tussen €275 en €500, afhankelijk van het woningtype en de omvang van de woning. Een NHG-conforme keuring kost doorgaans €380 tot €450 vanwege de striktere rapportage-eisen.",
  },
  {
    slug: "spoedaanvraag",
    question: "Kan ik een spoedaanvraag doen?",
    answer:
      "Ja. Bij spoed plannen wij de opname doorgaans binnen 24 uur in, tegen een meerprijs die vooraf duidelijk wordt vermeld — nooit verborgen kosten achteraf.",
  },
] satisfies FaqItem[]);

export function getFaqItems(slugs: string[]): FaqItem[] {
  return slugs
    .map((slug) => faqItems.find((f) => f.slug === slug))
    .filter((f): f is FaqItem => f !== undefined);
}

import { serviceSchema, type Service } from "@/types/content";
import { z } from "zod";

export const services: Service[] = z.array(serviceSchema).parse([
  {
    slug: "energielabel-woning",
    name: "Energielabel woning (bestaande bouw)",
    category: "energielabel",
    shortDescription:
      "Het wettelijk verplichte energielabel voor de verkoop of verhuur van uw bestaande woning, geregistreerd in EP-Online.",
    description: [
      "Verkoopt of verhuurt u uw woning? Dan bent u wettelijk verplicht een geldig energielabel te hebben. Onze erkende energieadviseurs beoordelen uw woning ter plaatse en registreren het definitieve label rechtstreeks in EP-Online, de landelijke database van RVO.",
      "Vanaf 29 mei 2026 geldt een nieuwe rekenmethodiek (NTA 8800:2025) met nieuwe verplichte indicatoren, waaronder het berekende jaarlijkse energiegebruik en de operationele broeikasgasemissies. Wij werken al volgens deze nieuwe methodiek zodra deze van kracht is, zodat uw label altijd juridisch actueel is.",
      "Een energielabel is na registratie 10 jaar geldig. Zonder geldig label riskeert u sinds 1 januari 2026 een boete van €550 (particulieren) of €1.100 (rechtspersonen), en kan een koper het ontbreken ervan als ontbindende voorwaarde opnemen.",
    ],
    priceFrom: 210,
    turnaroundTime: "Binnen 24 uur na de opname",
    applicableHousingTypes: ["appartement", "tussenwoning", "vrijstaand"],
    pricingTable: [
      { housingType: "appartement", priceFrom: 210, priceTo: 245, urgentSurcharge: 50 },
      { housingType: "tussenwoning", priceFrom: 245, priceTo: 265, urgentSurcharge: 50 },
      { housingType: "vrijstaand", priceFrom: 265, priceTo: 295, urgentSurcharge: 75 },
    ],
    faqSlugs: [
      "boete-energielabel",
      "wanneer-verplicht",
      "geldigheid-label",
      "nieuwe-rekenmethodiek-2026",
      "label-e-f-g",
      "spoedaanvraag",
    ],
    legalClaims: [
      {
        text: "Per 1 januari 2026 zijn de boetebedragen bij het ontbreken van een geldig energielabel verhoogd naar €550 voor particulieren en €1.100 voor rechtspersonen.",
        sourceLabel: "Rijksoverheid.nl",
        sourceUrl:
          "https://www.rijksoverheid.nl/onderwerpen/energielabel-woningen-en-gebouwen/vraag-en-antwoord/boete-bij-ontbreken-energielabel-woning",
        lastUpdated: "2026-07-01",
      },
      {
        text: "Vanaf 29 mei 2026 geldt een nieuwe rekenmethodiek (NTA 8800:2025) voortvloeiend uit de Europese richtlijn EPBD IV, met nieuwe verplichte indicatoren op het energielabel.",
        sourceLabel: "Volkshuisvesting Nederland",
        sourceUrl:
          "https://www.volkshuisvestingnederland.nl/actueel/nieuws/2026/04/02/nieuw-energielabel-voor-woningen-en-gebouwen-vanaf-29-mei-2026",
        lastUpdated: "2026-07-01",
      },
      {
        text: "Een energielabel is pas geldig zodra het geregistreerd is in EP-Online, de landelijke database van RVO, en blijft daarna 10 jaar geldig.",
        sourceLabel: "RVO.nl",
        sourceUrl: "https://www.rvo.nl/onderwerpen/wetten-en-regels-gebouwen/ep-online",
        lastUpdated: "2026-07-01",
      },
    ],
    certificationSlugs: ["brl9500", "centraal-register-techniek"],
    relatedServiceSlugs: ["bouwkundige-keuring", "combipakket-label-keuring"],
    reportContents: [
      "Energieprestatie op de schaal van A0 (bijna emissievrij) tot G",
      "Berekend jaarlijks energiegebruik en CO2-uitstoot",
      "Directe registratie in EP-Online",
      "Concrete aanbevelingen om uw label te verbeteren",
    ],
  },
  {
    slug: "energielabel-nieuwbouw",
    name: "Energielabel nieuwbouw",
    category: "energielabel",
    shortDescription:
      "Het verplichte energielabel bij oplevering van een nieuwbouwwoning, inclusief begeleiding richting label A0.",
    description: [
      "Bij oplevering van een nieuwbouwwoning is een energielabel wettelijk verplicht. Nieuwbouwwoningen scoren doorgaans hoog op de nieuwe labelschaal, tot en met de topklasse A0 voor bijna emissievrije woningen.",
    ],
    priceFrom: 245,
    turnaroundTime: "Binnen 2 werkdagen na oplevering",
    applicableHousingTypes: ["appartement", "tussenwoning", "vrijstaand"],
    pricingTable: [
      { housingType: "appartement", priceFrom: 245, priceTo: 275, urgentSurcharge: 50 },
      { housingType: "tussenwoning", priceFrom: 265, priceTo: 285, urgentSurcharge: 50 },
      { housingType: "vrijstaand", priceFrom: 285, priceTo: 325, urgentSurcharge: 75 },
    ],
    faqSlugs: ["wanneer-verplicht", "geldigheid-label", "nieuwe-rekenmethodiek-2026"],
    legalClaims: [
      {
        text: "Een energielabel is wettelijk verplicht bij oplevering van nieuwbouw.",
        sourceLabel: "Rijksoverheid.nl",
        sourceUrl:
          "https://www.rijksoverheid.nl/themas/klimaat-milieu-en-natuur/energielabel-woningen-en-gebouwen/energielabel-woning",
        lastUpdated: "2026-07-01",
      },
    ],
    certificationSlugs: ["brl9500", "centraal-register-techniek"],
    relatedServiceSlugs: ["energielabel-woning", "energielabel-bedrijfspand"],
    reportContents: [
      "Energieprestatie op de schaal van A0 tot G",
      "Directe registratie in EP-Online",
      "Afstemming met projectontwikkelaar of aannemer mogelijk",
    ],
  },
  {
    slug: "energielabel-bedrijfspand",
    name: "Energielabel bedrijfspand",
    category: "energielabel",
    shortDescription:
      "Energielabel voor kantoren, winkels en overige utiliteitsgebouwen, verplicht bij verkoop, verhuur en gebruik.",
    description: [
      "Ook bedrijfspanden en overige utiliteitsgebouwen hebben een geldig energielabel nodig bij verkoop, verhuur of ingebruikname. Wij verzorgen de opname en registratie voor kantoren, winkelruimtes en bedrijfsruimtes in Breda en omstreken.",
    ],
    priceFrom: 295,
    turnaroundTime: "Binnen 3 werkdagen na de opname",
    applicableHousingTypes: ["appartement", "tussenwoning", "vrijstaand"],
    pricingTable: [
      { housingType: "appartement", priceFrom: 295, priceTo: 395, urgentSurcharge: 75 },
      { housingType: "tussenwoning", priceFrom: 350, priceTo: 450, urgentSurcharge: 75 },
      { housingType: "vrijstaand", priceFrom: 450, priceTo: 650, urgentSurcharge: 100 },
    ],
    faqSlugs: ["wanneer-verplicht", "boete-energielabel"],
    legalClaims: [
      {
        text: "Een energielabel is wettelijk verplicht bij verkoop, verhuur en gebruik van utiliteitsgebouwen door overheidsinstanties.",
        sourceLabel: "Rijksoverheid.nl",
        sourceUrl:
          "https://www.rijksoverheid.nl/themas/klimaat-milieu-en-natuur/energielabel-woningen-en-gebouwen/energielabel-woning",
        lastUpdated: "2026-07-01",
      },
    ],
    certificationSlugs: ["brl9500", "centraal-register-techniek"],
    relatedServiceSlugs: ["energielabel-woning", "bouwkundige-keuring"],
    reportContents: [
      "Energieprestatie van het bedrijfspand",
      "Directe registratie in EP-Online",
      "Geschikt voor kantoren, winkels en bedrijfsruimtes",
    ],
  },
  {
    slug: "bouwkundige-keuring",
    name: "Bouwkundige keuring",
    category: "keuring",
    shortDescription:
      "Een grondige, onafhankelijke keuring van de bouwtechnische staat volgens de NTA 8060-norm, met foto's en kosteninschatting.",
    description: [
      "Een bouwkundige keuring geeft u inzicht in de technische staat van een woning voordat u koopt: gebreken die aandacht vragen, een inschatting van herstelkosten en een objectieve, reproduceerbare beoordeling volgens de NTA 8060-norm.",
      "De keuring vindt plaats in uw aanwezigheid en het rapport bevat foto's van geconstateerde gebreken plus een kosteninschatting op 1 en 5 jaar.",
    ],
    priceFrom: 275,
    turnaroundTime: "Rapport de eerstvolgende werkdag",
    applicableHousingTypes: ["appartement", "tussenwoning", "vrijstaand"],
    pricingTable: [
      { housingType: "appartement", priceFrom: 200, priceTo: 250, urgentSurcharge: 50 },
      { housingType: "tussenwoning", priceFrom: 250, priceTo: 350, urgentSurcharge: 50 },
      { housingType: "vrijstaand", priceFrom: 350, priceTo: 500, urgentSurcharge: 75 },
    ],
    faqSlugs: ["nhg-bouwkundige-keuring", "kosten-bouwkundige-keuring", "spoedaanvraag"],
    legalClaims: [
      {
        text: "De NTA 8060-norm beschrijft een uniforme methode voor de visuele, bouwkundige keuring van woningen, met een verplichte opnamelijst van minimaal te beoordelen onderdelen.",
        sourceLabel: "NEN.nl",
        sourceUrl:
          "https://www.nen.nl/nieuws/actueel/herziening-nta-8060-moet-bouwtechnische-woningkeuring-duidelijker-maken/",
        lastUpdated: "2026-07-01",
      },
    ],
    certificationSlugs: ["vakkundig-gekeurd", "centraal-register-techniek"],
    relatedServiceSlugs: ["nhg-keuring", "combipakket-label-keuring"],
    reportContents: [
      "Foto's van geconstateerde gebreken",
      "Kosteninschatting op 1 en 5 jaar",
      "Onderhoudsklasse van de woning",
      "Keuring in aanwezigheid van de klant",
    ],
  },
  {
    slug: "nhg-keuring",
    name: "NHG-conforme bouwkundige keuring",
    category: "keuring",
    shortDescription:
      "Bouwkundige keuring die voldoet aan de richtlijn NHG V&N 2026-1, vereist door geldverstrekkers bij Nationale Hypotheek Garantie.",
    description: [
      "Financiert u met Nationale Hypotheek Garantie (NHG) en schat de taxateur in dat achterstallig onderhoud meer dan 10% van de marktwaarde bedraagt? Dan is een bouwkundig rapport een harde eis. Onze NHG-conforme keuring voldoet aan de richtlijn NHG V&N 2026-1 die geldverstrekkers als voorwaarde stellen.",
      "De NHG-kostengrens in 2026 bedraagt €470.000, of €498.200 bij investering in energiebesparende maatregelen.",
    ],
    priceFrom: 380,
    turnaroundTime: "Rapport binnen 2 werkdagen",
    applicableHousingTypes: ["appartement", "tussenwoning", "vrijstaand"],
    pricingTable: [
      { housingType: "appartement", priceFrom: 380, priceTo: 410, urgentSurcharge: 75 },
      { housingType: "tussenwoning", priceFrom: 390, priceTo: 430, urgentSurcharge: 75 },
      { housingType: "vrijstaand", priceFrom: 420, priceTo: 450, urgentSurcharge: 100 },
    ],
    faqSlugs: ["nhg-bouwkundige-keuring", "kosten-bouwkundige-keuring"],
    legalClaims: [
      {
        text: "Rapporten moeten voor NHG-doeleinden voldoen aan de richtlijn NHG V&N 2026-1, wat geldverstrekkers als voorwaarde stellen. De NHG-kostengrens in 2026 bedraagt €470.000, of €498.200 bij investering in energiebesparende maatregelen.",
        sourceLabel: "HuisAssist.nl",
        sourceUrl: "https://huisassist.nl/bouwkundige-keuring/nhg/",
        lastUpdated: "2026-07-01",
      },
    ],
    certificationSlugs: ["vakkundig-gekeurd", "centraal-register-techniek"],
    relatedServiceSlugs: ["bouwkundige-keuring", "combipakket-label-keuring"],
    reportContents: [
      "Volledig conform richtlijn NHG V&N 2026-1",
      "Foto's van gebreken en kosteninschatting",
      "Direct te gebruiken door uw hypotheekadviseur of geldverstrekker",
    ],
  },
  {
    slug: "combipakket-label-keuring",
    name: "Combipakket: energielabel + bouwkundige keuring",
    category: "combi",
    shortDescription:
      "Energielabel en bouwkundige keuring in één bezoek, met één adviseur — handig voor kopers en verkopers die tijd willen besparen.",
    description: [
      "Waarom twee keer een adviseur over de vloer laten komen? In ons combipakket voeren wij het energielabel en de bouwkundige keuring in één afspraak uit, met scherpe gecombineerde tarieven.",
    ],
    priceFrom: 445,
    turnaroundTime: "Beide rapporten binnen 2 werkdagen",
    applicableHousingTypes: ["appartement", "tussenwoning", "vrijstaand"],
    pricingTable: [
      { housingType: "appartement", priceFrom: 445, priceTo: 490, urgentSurcharge: 90 },
      { housingType: "tussenwoning", priceFrom: 490, priceTo: 590, urgentSurcharge: 90 },
      { housingType: "vrijstaand", priceFrom: 590, priceTo: 750, urgentSurcharge: 125 },
    ],
    faqSlugs: ["boete-energielabel", "nhg-bouwkundige-keuring", "spoedaanvraag"],
    legalClaims: [
      {
        text: "Zowel het energielabel als de bouwkundige keuring blijven twee losse documenten met eigen wettelijke basis; het combipakket bundelt alleen het bezoek en de planning.",
        sourceLabel: "RVO.nl",
        sourceUrl: "https://www.rvo.nl/onderwerpen/wetten-en-regels-gebouwen/ep-online",
        lastUpdated: "2026-07-01",
      },
    ],
    certificationSlugs: ["brl9500", "vakkundig-gekeurd", "centraal-register-techniek"],
    relatedServiceSlugs: ["energielabel-woning", "bouwkundige-keuring", "nhg-keuring"],
    reportContents: [
      "Compleet energielabel, geregistreerd in EP-Online",
      "Volledig bouwkundig rapport volgens NTA 8060",
      "Eén adviseur, één afspraak, twee rapporten",
    ],
  },
] satisfies Service[]);

export function getService(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}

import { locationSchema, type Location } from "@/types/content";
import { z } from "zod";

export const locations: Location[] = z.array(locationSchema).parse([
  {
    slug: "breda",
    name: "Breda",
    type: "stad",
    districts: [
      "Centrum",
      "Belcrum",
      "Ginneken",
      "Heuvel",
      "Tuinzigt",
      "Prinsenbeek",
      "Teteringen",
      "Bavel",
      "Ulvenhout",
    ],
    avgHousingStock:
      "Een gevarieerde woningvoorraad: vooroorlogse tussenwoningen in Belcrum, jaren '30-woningen rond Ginneken, en nieuwbouw in Teteringen en Bavel.",
    turnaroundTime: "Binnen 24 uur, ook in de kernen rondom het centrum",
    localIntro: [
      "In Breda en de omliggende kernen voeren wij dagelijks energielabels en bouwkundige keuringen uit, van vooroorlogse woningen in Belcrum tot nieuwbouw in Teteringen.",
      "Doordat onze adviseurs de Bredase woningvoorraad goed kennen, kunnen we snel inplannen — vaak al de eerstvolgende werkdag, en bij spoed binnen 24 uur.",
    ],
    serviceSlugs: [
      "energielabel-woning",
      "energielabel-nieuwbouw",
      "energielabel-bedrijfspand",
      "bouwkundige-keuring",
      "nhg-keuring",
      "combipakket-label-keuring",
    ],
    geo: { lat: 51.5719, lng: 4.7683 },
  },
  {
    slug: "etten-leur",
    name: "Etten-Leur",
    type: "gemeente",
    districts: ["Centrum", "Banakkers", "Deelenhoek", "Grindhoven"],
    avgHousingStock:
      "Voornamelijk jaren '70 en '80 tussenwoningen, aangevuld met recentere nieuwbouwwijken.",
    turnaroundTime: "Binnen 1 tot 2 werkdagen",
    localIntro: [
      "Ook in Etten-Leur verzorgen wij energielabels en bouwkundige keuringen, met dezelfde vaste prijzen en werkwijze als in Breda.",
    ],
    serviceSlugs: ["energielabel-woning", "bouwkundige-keuring", "combipakket-label-keuring"],
    geo: { lat: 51.5735, lng: 4.6353 },
  },
  {
    slug: "oosterhout",
    name: "Oosterhout",
    type: "gemeente",
    districts: ["Centrum", "Dommelbergen", "Oosterheide", "Slotjes"],
    avgHousingStock:
      "Een mix van naoorlogse tussenwoningen en vrijstaande woningen in de groenere buitenwijken.",
    turnaroundTime: "Binnen 1 tot 2 werkdagen",
    localIntro: [
      "Vanuit Breda rijden onze adviseurs regelmatig naar Oosterhout voor energielabels en bouwkundige keuringen, met dezelfde snelle levertijd als in Breda zelf.",
    ],
    serviceSlugs: ["energielabel-woning", "bouwkundige-keuring", "nhg-keuring"],
    geo: { lat: 51.6453, lng: 4.8571 },
  },
  {
    slug: "teteringen",
    name: "Teteringen",
    type: "wijk",
    parentSlug: "breda",
    districts: ["Meulenspie", "Wisselaar", "Emerparck"],
    avgHousingStock:
      "Grotendeels nieuwbouw en recente uitbreidingswijken, met relatief hoge energielabels.",
    turnaroundTime: "Binnen 24 uur",
    localIntro: [
      "Teteringen is een van de snelst gegroeide kernen van Breda, met veel recente nieuwbouw. Voor nieuwbouwopleveringen plannen wij vaak al binnen enkele dagen in.",
    ],
    serviceSlugs: ["energielabel-woning", "energielabel-nieuwbouw", "combipakket-label-keuring"],
    geo: { lat: 51.6076, lng: 4.7893 },
  },
] satisfies Location[]);

export function getLocation(slug: string): Location | undefined {
  return locations.find((l) => l.slug === slug);
}

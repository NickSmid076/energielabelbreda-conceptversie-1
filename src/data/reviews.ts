import { reviewSchema, type Review } from "@/types/content";
import { z } from "zod";

export const reviews: Review[] = z.array(reviewSchema).parse([
  {
    author: "Marieke van Dongen",
    rating: 5,
    date: "2026-06-18",
    text: "Binnen een dag ons energielabel binnen, precies op tijd voor de verkoopadvertentie. Duidelijke uitleg en een vaste prijs zonder verrassingen.",
    source: "google",
    locationSlug: "breda",
  },
  {
    author: "Youssef El Amrani",
    rating: 5,
    date: "2026-05-02",
    text: "De bouwkundige keuring was zeer grondig, met duidelijke foto's van de gebreken en een kosteninschatting. Precies wat onze hypotheekadviseur nodig had voor de NHG-aanvraag.",
    source: "google",
    locationSlug: "breda",
  },
  {
    author: "Corine Peeters",
    rating: 5,
    date: "2026-04-27",
    text: "Energielabel en bouwkundige keuring in één afspraak geregeld, dat scheelde ons echt een dag vrij nemen. Vriendelijke en professionele adviseur.",
    source: "google",
    locationSlug: "breda",
  },
  {
    author: "Tom Hendriks",
    rating: 4,
    date: "2026-03-11",
    text: "Snel geholpen en het label was op tijd geregistreerd in EP-Online. Communicatie over de afspraak kon iets duidelijker.",
    source: "google",
    locationSlug: "breda",
  },
  {
    author: "Fatima Ziani",
    rating: 5,
    date: "2026-02-20",
    text: "Als verhuurder van meerdere appartementen fijn dat ze meerdere adressen tegelijk konden inplannen. Duidelijke facturen en op tijd geleverd.",
    source: "google",
    locationSlug: "breda",
  },
] satisfies Review[]);

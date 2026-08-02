import { howItWorksStepSchema, type HowItWorksStep } from "@/types/content";
import { z } from "zod";

export const howItWorksSteps: HowItWorksStep[] = z.array(howItWorksStepSchema).parse([
  {
    step: 1,
    title: "Plan uw afspraak",
    description:
      "Vul het aanvraagformulier in met uw adres, woningtype en gewenste dienst. Spoed? Dan plannen we vaak al binnen 24 uur in.",
    icon: "calendar",
  },
  {
    step: 2,
    title: "Wij bezoeken uw woning",
    description:
      "Een erkend adviseur beoordeelt uw woning ter plaatse, gemiddeld 1,5 tot 2 uur, in uw aanwezigheid.",
    icon: "home-check",
  },
  {
    step: 3,
    title: "Rapport & registratie",
    description:
      "Het energielabel wordt geregistreerd in EP-Online of het bouwkundig rapport wordt volgens NTA 8060 opgesteld.",
    icon: "file-check",
  },
  {
    step: 4,
    title: "U ontvangt uw document",
    description:
      "U ontvangt het definitieve, rechtsgeldige document per e-mail — het energielabel is vervolgens 10 jaar geldig.",
    icon: "send",
  },
] satisfies HowItWorksStep[]);

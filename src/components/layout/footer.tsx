import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { company } from "@/data/company";
import { services } from "@/data/services";
import { locations } from "@/data/locations";
import { certifications } from "@/data/certifications";
import { toTelHref } from "@/lib/phone";

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface-alt">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="text-lg font-bold text-primary">{company.name}</p>
            <p className="mt-3 text-sm text-muted-foreground">
              Energielabels en bouwkundige keuringen in Breda en omstreken, uitgevoerd
              door erkende, gecertificeerde adviseurs.
            </p>
            <ul className="mt-4 flex flex-col gap-2 text-sm text-muted-foreground">
              <li className="flex items-center gap-2">
                <MapPin aria-hidden="true" className="h-4 w-4 shrink-0" />
                {company.street}, {company.postalCode} {company.city}
              </li>
              <li className="flex items-center gap-2">
                <Phone aria-hidden="true" className="h-4 w-4 shrink-0" />
                <a href={toTelHref(company.phone)} className="hover:text-primary">
                  {company.phone}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail aria-hidden="true" className="h-4 w-4 shrink-0" />
                <a href={`mailto:${company.email}`} className="hover:text-primary">
                  {company.email}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-sm font-semibold text-foreground">Diensten</p>
            <ul className="mt-4 flex flex-col gap-2 text-sm text-muted-foreground">
              <li>
                <Link href="/webshop" className="font-medium text-primary hover:underline">
                  Webshop — direct bestellen
                </Link>
              </li>
              {services.map((service) => (
                <li key={service.slug}>
                  <Link href={`/diensten/${service.slug}`} className="hover:text-primary">
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-sm font-semibold text-foreground">Locaties</p>
            <ul className="mt-4 flex flex-col gap-2 text-sm text-muted-foreground">
              {locations.map((location) => (
                <li key={location.slug}>
                  <Link href={`/locaties/${location.slug}`} className="hover:text-primary">
                    {location.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-sm font-semibold text-foreground">Certificeringen</p>
            <ul className="mt-4 flex flex-col gap-2 text-sm text-muted-foreground">
              {certifications.map((cert) => (
                <li key={cert.slug}>{cert.name}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {new Date().getFullYear()} {company.legalName} — KvK {company.kvkNumber}
          </p>
          <div className="flex gap-4">
            <Link href="/privacyverklaring" className="hover:text-primary">
              Privacyverklaring
            </Link>
            <Link href="/algemene-voorwaarden" className="hover:text-primary">
              Algemene voorwaarden
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

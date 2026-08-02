import { ShieldCheck } from "lucide-react";
import { certifications } from "@/data/certifications";

export function CertificationBadges({ slugs }: { slugs?: string[] }) {
  const items = slugs
    ? certifications.filter((cert) => slugs.includes(cert.slug))
    : certifications;

  if (items.length === 0) return null;

  return (
    <ul className="flex flex-wrap gap-4">
      {items.map((cert) => (
        <li
          key={cert.slug}
          className="flex items-start gap-3 border border-border bg-surface px-4 py-3.5"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center bg-primary text-primary-foreground">
            <ShieldCheck aria-hidden="true" className="h-5 w-5" />
          </span>
          <div>
            <p className="text-sm font-semibold text-foreground">{cert.name}</p>
            <p className="text-xs text-muted-foreground">{cert.issuer}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

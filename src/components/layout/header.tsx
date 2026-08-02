"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { CartButton } from "@/components/webshop/cart-button";
import { company } from "@/data/company";
import { toTelHref } from "@/lib/phone";

const navLinks = [
  { href: "/diensten/energielabel-woning", label: "Energielabel" },
  { href: "/diensten/bouwkundige-keuring", label: "Bouwkundige keuring" },
  { href: "/locaties/breda", label: "Locaties" },
  { href: "/webshop", label: "Webshop" },
  { href: "/#prijzen", label: "Prijzen" },
];

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-surface/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="text-lg font-bold text-primary">
          {company.name}
        </Link>

        <nav
          aria-label="Hoofdnavigatie"
          className="hidden items-center gap-6 lg:flex"
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-foreground transition-colors duration-200 hover:text-primary"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          <a
            href={toTelHref(company.phone)}
            className="flex items-center gap-2 text-sm font-medium text-foreground transition-colors duration-200 hover:text-primary"
          >
            <Phone aria-hidden="true" className="h-4 w-4" />
            {company.phone}
          </a>
          <CartButton />
          <Link href="/aanvragen" className={buttonVariants({ variant: "accent", size: "sm" })}>
            Direct aanvragen
          </Link>
        </div>

        <div className="flex items-center gap-4 lg:hidden">
          <CartButton />
          <button
            type="button"
            className="cursor-pointer text-foreground"
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            aria-label={isMenuOpen ? "Sluit menu" : "Open menu"}
            onClick={() => setIsMenuOpen((open) => !open)}
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <nav
          id="mobile-menu"
          aria-label="Mobiele navigatie"
          className="border-t border-border bg-surface px-4 py-4 lg:hidden"
        >
          <ul className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm font-medium text-foreground"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <a
                href={toTelHref(company.phone)}
                className="flex items-center gap-2 text-sm font-medium text-foreground"
              >
                <Phone aria-hidden="true" className="h-4 w-4" />
                {company.phone}
              </a>
            </li>
            <li>
              <Link
                href="/aanvragen"
                onClick={() => setIsMenuOpen(false)}
                className={buttonVariants({ variant: "accent", className: "w-full" })}
              >
                Direct aanvragen
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}

"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/gallery", label: "Gallery" },
  { href: "/process", label: "Process" },
  { href: "/contact", label: "Contact" },
];

export default function Nav() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 bg-ink text-background">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-3">
          <span className="relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-background/10">
            <Image
              src="/Dar_AlFann_by_Nawal/images/brand/logo.jpeg"
              alt="Dar Al-Fann by Nawal logo"
              fill
              sizes="40px"
              className="scale-125 object-cover"
            />
          </span>
          <span className="leading-tight">
            <span className="block font-serif text-lg tracking-wide text-background">
              Dar Al-Fann <span className="text-accent">by Nawal</span>
            </span>
            <span className="font-arabic block text-xs text-background/60" dir="rtl">
              دار الفن
            </span>
          </span>
        </Link>
        <div className="flex items-center gap-8">
          <nav className="hidden gap-8 text-sm uppercase tracking-wide text-background/70 sm:flex">
            {links.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative py-1 transition-colors hover:text-accent ${
                    active ? "text-accent" : ""
                  }`}
                >
                  {link.label}
                  {active && (
                    <span className="absolute -bottom-1 left-0 h-px w-full bg-accent" />
                  )}
                </Link>
              );
            })}
          </nav>
          <Link
            href="/contact"
            className="hidden rounded-sm bg-accent px-5 py-2.5 text-xs uppercase tracking-wide text-ink transition-opacity hover:opacity-90 sm:block"
          >
            Get in Touch
          </Link>
        </div>
      </div>
    </header>
  );
}

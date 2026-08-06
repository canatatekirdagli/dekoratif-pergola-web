"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { InstagramIcon } from "@/components/InstagramIcon";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { INSTAGRAM_URL, NAV_ITEMS, WHATSAPP_URL } from "@/lib/site";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="container nav-wrap">
        <Link className="brand" href="/" onClick={() => setOpen(false)}>
          <Image
            src="/assets/logo.png"
            width={190}
            height={58}
            alt="Dekoratif Pergola - Pergole Sistemleri"
            priority
          />
        </Link>
        <button
          className="nav-toggle"
          aria-label="Menüyü Aç/Kapat"
          type="button"
          onClick={() => setOpen((value) => !value)}
        >
          Menu
        </button>
        <nav className={`nav-links${open ? " open" : ""}`} aria-label="Ana menü">
          {NAV_ITEMS.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                className={active ? "active" : undefined}
                href={item.href}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            );
          })}
          <a
            className="nav-instagram"
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
          >
            <InstagramIcon />
          </a>
          <a
            className="nav-whatsapp"
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            <WhatsAppIcon />
            İletişime Geç
          </a>
        </nav>
      </div>
    </header>
  );
}

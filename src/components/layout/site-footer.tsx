import Link from "next/link";
import { MapPin, MessageCircle } from "lucide-react";
import { Container } from "@/components/ui/container";
import { footerNav } from "@/config/navigation";
import { getWhatsAppLink, siteConfig } from "@/config/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-teal-100 bg-brand-dark py-14 text-slate-300">
      <Container>
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-lg font-extrabold tracking-tight text-white"
            >
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-brand-secondary text-white">
                <MapPin className="h-4 w-4" aria-hidden="true" />
              </span>
              <span>{siteConfig.name}</span>
            </Link>
            <p className="mt-3 max-w-xs text-sm leading-6 text-slate-300">
              {siteConfig.description}
            </p>
            <div className="mt-4 flex flex-wrap gap-3 text-xs font-medium">
              <a
                href={getWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-1.5 rounded-lg bg-brand-secondary px-3.5 text-white hover:opacity-90"
              >
                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                WhatsApp Support
              </a>
            </div>
          </div>

          {footerNav.map((group) => (
            <div key={group.heading}>
              <h2 className="text-sm font-semibold text-white">{group.heading}</h2>
              <ul className="mt-3 space-y-2 text-sm text-slate-300">
                {group.items.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="inline-flex min-h-8 items-center transition-colors hover:text-teal-300"
                    >
                      {item.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col justify-between gap-3 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row">
          <p>
            &copy; 2026 {siteConfig.name}. Launching in {siteConfig.city}, {siteConfig.state}.
          </p>
          <p>
            App links:{" "}
            <a
              href={siteConfig.playStoreUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-white"
            >
              Google Play
            </a>{" "}
            &middot;{" "}
            <a
              href={siteConfig.appStoreUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-white"
            >
              App Store
            </a>
          </p>
        </div>
      </Container>
    </footer>
  );
}

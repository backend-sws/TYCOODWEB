import Link from "next/link";
import { MapPin, Menu, PhoneCall } from "lucide-react";
import { Container } from "@/components/ui/container";
import { mainNav } from "@/config/navigation";
import { siteConfig } from "@/config/site";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-teal-100 bg-white/95 backdrop-blur-md">
      <Container className="flex h-16 items-center justify-between gap-4">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-lg font-extrabold tracking-tight text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
        >
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-brand text-white">
            <MapPin className="h-4 w-4" aria-hidden="true" />
          </span>
          <span>{siteConfig.name}</span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-5 lg:flex">
          <ul className="flex items-center gap-5 text-sm font-medium text-slate-700">
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="rounded-md py-1 transition-colors hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                >
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href="/#lead-callback"
            className="inline-flex min-h-11 items-center gap-1.5 rounded-xl bg-brand px-4 text-sm font-semibold text-white transition-colors hover:bg-brand-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          >
            <PhoneCall className="h-3.5 w-3.5" aria-hidden="true" />
            Get Callback
          </Link>
        </nav>

        <details className="relative lg:hidden">
          <summary className="inline-flex min-h-11 min-w-11 cursor-pointer list-none items-center justify-center rounded-xl border border-teal-200 bg-mint-soft px-3 text-sm font-semibold text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand">
            <Menu className="h-5 w-5" aria-hidden="true" />
            <span className="sr-only">Toggle menu</span>
          </summary>
          <nav
            aria-label="Mobile"
            className="absolute right-0 mt-2 w-60 rounded-2xl border border-teal-100 bg-white p-3 shadow-lg"
          >
            <ul className="space-y-1 text-sm font-medium text-slate-700">
              {mainNav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="flex min-h-11 items-center rounded-xl px-3 hover:bg-mint hover:text-brand"
                  >
                    {item.title}
                  </Link>
                </li>
              ))}
              <li className="pt-2">
                <Link
                  href="/#lead-callback"
                  className="flex min-h-11 items-center justify-center rounded-xl bg-brand px-3 font-semibold text-white"
                >
                  Get Callback
                </Link>
              </li>
            </ul>
          </nav>
        </details>
      </Container>
    </header>
  );
}

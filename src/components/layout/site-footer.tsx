import Link from "next/link";
import { Container } from "@/components/ui/container";
import { footerNav } from "@/config/navigation";
import { siteConfig } from "@/config/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-zinc-200 bg-zinc-50/60 py-12 dark:border-zinc-800 dark:bg-zinc-950/60">
      <Container>
        <div className="grid gap-8 sm:grid-cols-3">
          <div>
            <p className="text-base font-bold text-foreground">{siteConfig.name}</p>
            <p className="mt-2 max-w-xs text-sm leading-6 text-zinc-600 dark:text-zinc-400">
              {siteConfig.description}
            </p>
          </div>
          {footerNav.map((group) => (
            <div key={group.heading}>
              <h2 className="text-sm font-semibold text-foreground">
                {group.heading}
              </h2>
              <ul className="mt-3 space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
                {group.items.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="transition-colors hover:text-foreground"
                    >
                      {item.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-10 border-t border-zinc-200 pt-6 text-xs text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
          Built with Next.js App Router, enterprise feature modules, and structured SEO defaults.
        </div>
      </Container>
    </footer>
  );
}

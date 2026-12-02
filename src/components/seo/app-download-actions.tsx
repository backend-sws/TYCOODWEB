import { MessageCircle, Smartphone } from "lucide-react";
import { getWhatsAppLink, siteConfig } from "@/config/site";
import { cn } from "@/lib/cn";

export interface AppDownloadActionsProps {
  dark?: boolean;
  className?: string;
}

/**
 * Reusable App Store, Google Play, and WhatsApp callback CTA buttons.
 * Stacks into a clean 2-col + full-width layout on narrow mobile screens (320px+).
 */
export function AppDownloadActions({
  dark = false,
  className,
}: AppDownloadActionsProps) {
  return (
    <div
      className={cn(
        "grid grid-cols-1 gap-2.5 min-[360px]:grid-cols-2 sm:flex sm:flex-wrap sm:items-center sm:gap-3",
        className
      )}
    >
      <a
        href={siteConfig.playStoreUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(
          "inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors sm:px-5 focus-visible:outline-2 focus-visible:outline-offset-2",
          dark
            ? "bg-white text-brand hover:bg-mint focus-visible:outline-white"
            : "bg-brand text-white hover:bg-brand-secondary focus-visible:outline-brand"
        )}
      >
        <Smartphone className="h-4 w-4 shrink-0" aria-hidden="true" />
        Google Play
      </a>

      <a
        href={siteConfig.appStoreUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(
          "inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition-colors sm:px-5 focus-visible:outline-2 focus-visible:outline-offset-2",
          dark
            ? "border-white/30 bg-white/10 text-white hover:bg-white/20 focus-visible:outline-white"
            : "border-teal-200 bg-white text-foreground hover:bg-mint-soft focus-visible:outline-brand"
        )}
      >
        <Smartphone className="h-4 w-4 shrink-0" aria-hidden="true" />
        App Store
      </a>

      <a
        href={getWhatsAppLink()}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(
          "inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition-colors min-[360px]:col-span-2 sm:col-span-1 sm:px-5 focus-visible:outline-2 focus-visible:outline-offset-2",
          dark
            ? "border-teal-300/40 text-teal-100 hover:bg-white/10 focus-visible:outline-teal-200"
            : "border-brand/30 bg-mint text-brand hover:bg-teal-100 focus-visible:outline-brand"
        )}
      >
        <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
        WhatsApp Callback
      </a>
    </div>
  );
}

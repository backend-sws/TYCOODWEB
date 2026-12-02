import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export interface SemanticArticleProps {
  title: string;
  subtitle?: string;
  publishedAt?: string;
  publishedLabel?: string;
  author?: string;
  children: ReactNode;
  className?: string;
}

/**
 * Semantic <article> wrapper with machine-readable <time> and clean heading hierarchy.
 */
export function SemanticArticle({
  title,
  subtitle,
  publishedAt,
  publishedLabel,
  author,
  children,
  className,
}: SemanticArticleProps) {
  return (
    <article className={cn("space-y-6", className)}>
      <header className="space-y-3 border-b border-teal-100 pb-6">
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          {title}
        </h1>
        {subtitle ? (
          <p className="text-base leading-7 text-slate-600 sm:text-lg">
            {subtitle}
          </p>
        ) : null}
        {(author || publishedAt) ? (
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500">
            {author ? <span>By {author}</span> : null}
            {publishedAt ? (
              <time dateTime={publishedAt}>{publishedLabel ?? publishedAt}</time>
            ) : null}
          </div>
        ) : null}
      </header>
      <div className="space-y-4 leading-7 text-slate-700">
        {children}
      </div>
    </article>
  );
}

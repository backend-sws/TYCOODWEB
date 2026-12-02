import { Container } from "@/components/ui/container";
import { LinkButton } from "@/components/ui/button";

export default function NotFound() {
  return (
    <Container className="py-24 text-center">
      <p className="text-sm font-semibold uppercase tracking-widest text-zinc-500">
        404
      </p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight text-foreground">
        Page not found
      </h1>
      <p className="mt-3 text-sm text-zinc-600 dark:text-zinc-400">
        The page you requested does not exist or has moved.
      </p>
      <div className="mt-6">
        <LinkButton href="/">Back to Home</LinkButton>
      </div>
    </Container>
  );
}

import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <div className={cn("relative font-headline text-2xl font-extrabold tracking-tight", className)}>
      <span className="text-gradient-primary">Teen13</span>
      <span
        className="absolute left-0 top-0 bg-gradient-to-r from-primary/80 to-accent/80 bg-clip-text text-transparent"
        style={{ textShadow: "0px 1px 1px hsla(0, 0%, 100%, 0.2)" }}
        aria-hidden="true"
      >
        Teen13
      </span>
    </div>
  );
}

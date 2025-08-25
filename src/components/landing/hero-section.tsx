import Link from "next/link";
import { Button } from "@/components/ui/button";
import { CircleDollarSign, Dice5, Rocket } from "lucide-react";
import { GamePreviewCard } from "./game-preview-card";
import { cn } from "@/lib/utils";

const FloatingIcon = ({
  icon: Icon,
  className,
  animationDelay,
}: {
  icon: React.ElementType;
  className?: string;
  animationDelay?: string;
}) => (
  <div
    className={cn(
      "absolute text-white/10 animate-float",
      className
    )}
    style={{ animationDelay }}
  >
    <Icon className="size-full" />
  </div>
);

export function HeroSection() {
  return (
    <section className="relative w-full overflow-hidden bg-background">
      <div className="absolute inset-0 z-0 bg-gradient-to-br from-background via-secondary/10 to-primary/10" />
      <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_50%_50%,transparent_50%,hsl(var(--background))_90%)]" />
      
      <FloatingIcon icon={Rocket} className="size-24 top-1/4 left-1/4" animationDelay="0s" />
      <FloatingIcon icon={Dice5} className="size-32 top-1/2 right-1/4" animationDelay="-2s" />
      <FloatingIcon icon={CircleDollarSign} className="size-20 bottom-1/4 left-1/3" animationDelay="-4s" />

      <div className="container relative z-10 mx-auto grid min-h-[80vh] items-center gap-8 px-4 py-16 md:grid-cols-2 md:py-24 lg:px-8">
        <div className="flex flex-col items-center text-center md:items-start md:text-left">
          <h1 className="font-headline text-5xl font-extrabold tracking-tighter sm:text-6xl md:text-7xl">
            <span className="animate-gradient-move bg-[length:200%_auto] bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">Play. Win.</span>
            <span className="block text-gradient-primary">Repeat.</span>
          </h1>
          <p className="mt-4 max-w-md text-lg text-muted-foreground sm:text-xl">
            Unleash your winning streak! Dive into a world of thrilling games where fortune favors the bold. Your next big win is just a click away.
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <Button
              asChild
              size="lg"
              className="h-12 rounded-full bg-gradient-primary px-8 text-base font-bold text-primary-foreground shadow-lg transition-all hover:scale-105 hover:shadow-primary/40"
            >
              <Link href="/auth/register">
                Register / رجسٹر کریں
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="h-12 rounded-full border-2 border-primary bg-transparent px-8 text-base font-bold text-primary transition-all hover:scale-105 hover:bg-primary/10"
            >
              <Link href="/auth/login">
                Sign In / سائن اِن
              </Link>
            </Button>
          </div>
        </div>
        <div className="hidden items-center justify-center md:flex">
          <GamePreviewCard />
        </div>
      </div>
    </section>
  );
}

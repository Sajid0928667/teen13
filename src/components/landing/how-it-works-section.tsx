import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { UserPlus, Gamepad2, Banknote } from "lucide-react";

const steps = [
  {
    icon: UserPlus,
    title: "1. Register an Account",
    description: "Sign up in seconds. All you need is an email to start your journey with Teen13."
  },
  {
    icon: Gamepad2,
    title: "2. Play Fun Games",
    description: "Use your virtual coins to play our selection of exciting games. Test your luck and skill!"
  },
  {
    icon: Banknote,
    title: "3. Withdraw Winnings",
    description: "Cash out your virtual winnings. Our withdrawal process is fast, simple, and secure (demo only)."
  }
];

export function HowItWorksSection() {
  return (
    <section className="w-full py-12 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center space-y-4 text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
            Get Started in 3 Easy Steps
          </h2>
          <p className="max-w-[700px] text-muted-foreground md:text-xl">
            Joining the fun at Teen13 is quick and straightforward. Follow these steps to dive into the action.
          </p>
        </div>
        <div className="mx-auto mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {steps.map((step, index) => (
            <Card key={index} className="flex transform flex-col items-center rounded-2xl border-border/50 bg-card p-6 text-center shadow-lg transition-all hover:scale-105 hover:shadow-primary/20">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-primary text-primary-foreground">
                <step.icon className="h-8 w-8" />
              </div>
              <CardHeader className="p-0">
                <CardTitle className="font-headline text-xl font-bold">{step.title}</CardTitle>
              </CardHeader>
              <CardDescription className="mt-2 text-base">
                {step.description}
              </CardDescription>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

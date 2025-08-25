import { Users, Gamepad2, Award } from "lucide-react";

const stats = [
  {
    icon: Users,
    value: 5834,
    label: "Happy Users",
    suffix: "+",
  },
  {
    icon: Gamepad2,
    value: 120,
    label: "Games Played",
    suffix: "k+",
  },
  {
    icon: Award,
    value: 78,
    label: "Coins Awarded",
    suffix: "M+",
  },
];

export function StatsSection() {
  return (
    <section className="w-full bg-background/50 py-12 md:py-24">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 gap-8 text-center md:grid-cols-3 md:gap-12">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col items-center">
              <div className="flex items-center justify-center gap-2">
                <stat.icon className="h-8 w-8 text-primary" />
                <div className="flex items-baseline gap-1">
                  <span className="font-headline text-4xl font-bold tracking-tighter text-gradient-primary">
                    {stat.value.toLocaleString()}
                  </span>
                  <span className="text-3xl font-bold text-gradient-primary">
                    {stat.suffix}
                  </span>
                </div>
              </div>
              <p className="mt-2 text-base font-medium text-muted-foreground">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

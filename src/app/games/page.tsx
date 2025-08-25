
import Image from "next/image";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Play } from "lucide-react";

const games = [
  { name: "Dice", href: "/games/dice", thumb: "/images/dice-thumb.png", hint: "dice casino", description: "A classic game of chance. Roll the dice and test your luck." },
  { name: "Roulette", href: "/games/roulette", thumb: "/images/roulette-thumb.png", hint: "roulette wheel", description: "Spin the wheel and bet on your lucky numbers." },
  { name: "Crash", href: "/games/crash", thumb: "/images/crash-thumb.png", hint: "rocket space", description: "Watch the multiplier grow, but cash out before it crashes!" },
  { name: "Slots", href: "/games/slots", thumb: "/images/slots-thumb.png", hint: "slot machine", description: "Spin the reels for a chance to win big in this classic casino game." },
  { name: "Dragon Tiger", href: "/games/dragon-tiger", thumb: "/images/dragon-tiger-thumb.png", hint: "dragon tiger", description: "A simple, fast-paced game where Dragon and Tiger battle it out." },
  { name: "Blackjack", href: "#", thumb: "/images/blackjack-thumb.png", hint: "playing cards", description: "Try to beat the dealer by getting as close to 21 as possible." },
  { name: "Poker", href: "#", thumb: "/images/poker-thumb.png", hint: "poker chips", description: "Join a table and show off your best poker face." },
];

export default function GamesPage() {
  return (
    <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
      <div className="text-center mb-12">
        <h1 className="font-headline text-4xl font-extrabold tracking-tighter sm:text-5xl md:text-6xl text-gradient-primary">
          Our Games
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground sm:text-xl">
          Explore our collection of exciting and fair mini-games.
        </p>
      </div>
      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {games.map((game) => (
          <Card key={game.name} className="overflow-hidden rounded-2xl bg-card/80 backdrop-blur-lg shadow-lg transition-all hover:scale-105 hover:shadow-primary/20">
            <CardContent className="p-0">
              <div className="relative aspect-video w-full">
                <Image
                  src={game.thumb}
                  data-ai-hint={game.hint}
                  alt={`${game.name} game thumbnail`}
                  fill
                  className="object-cover"
                />
                <Badge className="absolute left-4 top-4 bg-gradient-primary font-bold text-white shadow-lg">
                  {game.name}
                </Badge>
              </div>
              <div className="p-6">
                <CardTitle className="font-headline text-xl">{game.name}</CardTitle>
                <CardDescription className="mt-2 h-12 text-base">{game.description}</CardDescription>
                 <Button asChild className="w-full mt-4 bg-gradient-primary font-bold text-primary-foreground">
                  <Link href={game.href}>
                    <Play className="mr-2 h-4 w-4" />
                    Play Now
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

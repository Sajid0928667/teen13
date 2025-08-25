import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Badge } from "../ui/badge";

const games = [
  { name: "Dice", thumb: "/dice.jpg", hint: "dice casino" },
  { name: "Roulette", thumb: "/roulette.jpg", hint: "roulette wheel" },
  { name: "Crash", thumb: "/crash.jpg", hint: "rocket space" },
  { name: "Slots", thumb: "/slots.jpg", hint: "slot machine" },
];

export function GamePreviewCard() {
  return (
    <Card className="w-full max-w-sm overflow-hidden rounded-2xl border-primary/20 bg-white/5 backdrop-blur-lg shadow-2xl shadow-primary/20">
      <CardContent className="p-4">
        <Carousel className="w-full" opts={{ loop: true }}>
          <CarouselContent>
            {games.map((game, index) => (
              <CarouselItem key={index}>
                <div className="relative aspect-[3/2] w-full">
                  <Image
                    src={`https://placehold.co/600x400.png`}
                    data-ai-hint={game.hint}
                    alt={`${game.name} game thumbnail`}
                    fill
                    className="rounded-lg object-cover"
                  />
                  <Badge className="absolute left-3 top-3 bg-gradient-primary font-bold text-white shadow-lg">
                    {game.name}
                  </Badge>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <div className="absolute bottom-4 right-4 flex gap-2">
            <CarouselPrevious className="static translate-y-0 text-white bg-black/20 hover:bg-black/40 border-white/20 hover:text-white" />
            <CarouselNext className="static translate-y-0 text-white bg-black/20 hover:bg-black/40 border-white/20 hover:text-white" />
          </div>
        </Carousel>
      </CardContent>
    </Card>
  );
}

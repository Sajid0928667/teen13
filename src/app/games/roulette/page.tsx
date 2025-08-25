

"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { RotateCw, ArrowLeft, Wallet, HandCoins } from "lucide-react";
import Link from "next/link";

const ROULETTE_NUMBERS = [
  0, 32, 15, 19, 4, 21, 2, 25, 17, 34, 6, 27, 13, 36, 11, 30, 8, 23, 10, 5,
  24, 16, 33, 1, 20, 14, 31, 9, 22, 18, 29, 7, 28, 12, 35, 3, 26,
];

const NUMBER_COLORS: { [key: number]: "red" | "black" | "green" } = {
  0: "green",
  32: "red", 15: "black", 19: "red", 4: "black", 21: "red", 2: "black",
  25: "red", 17: "black", 34: "red", 6: "black", 27: "red", 13: "black",
  36: "red", 11: "black", 30: "red", 8: "black", 23: "red", 10: "black",
  5: "red", 24: "black", 16: "red", 33: "black", 1: "red", 20: "black",
  14: "red", 31: "black", 9: "red", 22: "black", 29: "black", 7: "red",
  28: "black", 12: "red", 35: "black", 3: "red", 26: "black",
};

const BET_TYPES = {
    'number': 35,
    'red': 1,
    'black': 1,
};

const ResultOverlay = ({ message, visible, type }: { message: string | null; visible: boolean; type: 'win' | 'lose' | null }) => (
    <div className={cn(
        "absolute inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center transition-opacity duration-300 z-30",
        visible ? "opacity-100" : "opacity-0 pointer-events-none"
    )}>
        <p className={cn(
          "font-headline text-4xl sm:text-5xl drop-shadow-lg text-center",
           type === 'win' ? 'text-green-400' : 'text-destructive'
        )}>
          {message}
        </p>
    </div>
);


export default function RoulettePage() {
  const [balance, setBalance] = useState(1000);
  const [betAmount, setBetAmount] = useState(10);
  const [bets, setBets] = useState<{ [key: string]: number }>({});
  const [spinning, setSpinning] = useState(false);
  const [result, setResult] = useState<number | null>(null);
  const [rotation, setRotation] = useState(0);
  const [resultMessage, setResultMessage] = useState<string | null>(null);
  const [resultType, setResultType] = useState<'win' | 'lose' | null>(null);

  const totalBet = Object.values(bets).reduce((sum, amount) => sum + amount, 0);

  const placeBet = (betType: string, value?: number) => {
    if (spinning) return;
    if (betAmount > balance - totalBet) {
        setResultMessage("Insufficient Balance");
        setResultType('lose');
        setTimeout(() => setResultMessage(null), 2000);
        return;
    }
    const key = value !== undefined ? `${betType}-${value}` : betType;
    setBets(prev => ({...prev, [key]: (prev[key] || 0) + betAmount }));
  };

  const handleSpin = () => {
    if (totalBet === 0) {
      setResultMessage("Place a bet first!");
      setResultType('lose');
      setTimeout(() => setResultMessage(null), 2000);
      return;
    }
    if (totalBet > balance) {
        setResultMessage("Total bet exceeds balance!");
        setResultType('lose');
        setTimeout(() => setResultMessage(null), 2000);
        return;
    }

    setSpinning(true);
    setResult(null);
    setBalance(prev => prev - totalBet);

    const spins = Math.floor(Math.random() * 5) + 5; // 5 to 10 full spins
    const winningNumberIndex = Math.floor(Math.random() * ROULETTE_NUMBERS.length);
    const winningNumber = ROULETTE_NUMBERS[winningNumberIndex];
    const degreePerNumber = 360 / ROULETTE_NUMBERS.length;
    const finalRotation = (spins * 360) + (winningNumberIndex * degreePerNumber * -1) + (degreePerNumber/2);

    setRotation(finalRotation);

    setTimeout(() => {
        setSpinning(false);
        setResult(winningNumber);
        calculateWinnings(winningNumber);
        setBets({});
    }, 5000); // Corresponds to animation duration
  };

  const calculateWinnings = (winningNumber: number) => {
      let winnings = 0;
      const winningColor = NUMBER_COLORS[winningNumber];

      for (const betKey in bets) {
          const currentBetAmount = bets[betKey];
          const [betType, betValue] = betKey.split('-');

          if (betType === 'number' && parseInt(betValue) === winningNumber) {
              winnings += currentBetAmount * BET_TYPES.number + currentBetAmount;
          }
          if (betType === winningColor) {
              winnings += currentBetAmount * BET_TYPES[winningColor] + currentBetAmount;
          }
      }

      if (winnings > 0) {
          setBalance(prev => prev + winnings);
          setResultMessage(`You Won ${winnings.toFixed(2)}!`);
          setResultType('win');
      } else {
          setResultMessage(`Landed on ${winningNumber}. You Lost.`);
          setResultType('lose');
      }
      setTimeout(() => {
         setResultMessage(null);
         setResultType(null);
      }, 3000);
  };


  const renderBettingBoard = () => {
    return (
      <div className="p-2 sm:p-4 bg-card/50 rounded-lg">
        <div className="grid grid-cols-6 sm:grid-cols-12 gap-1">
          {Array.from({ length: 36 }, (_, i) => i + 1).map((number) => (
            <Button
              key={number}
              variant="outline"
              className={cn(
                "h-10 sm:h-12 w-full text-sm sm:text-lg font-bold p-0 relative",
                NUMBER_COLORS[number] === 'red' && "bg-destructive/80 text-destructive-foreground hover:bg-destructive",
                NUMBER_COLORS[number] === 'black' && "bg-foreground text-background hover:bg-black",
                bets[`number-${number}`] && "ring-4 ring-yellow-400"
              )}
              onClick={() => placeBet('number', number)}
            >
              {number}
              {bets[`number-${number}`] && <Badge className="absolute -top-1 -right-1 p-0.5 h-auto min-w-4 text-xs bg-yellow-400 text-black">{bets[`number-${number}`]! / betAmount}</Badge>}
            </Button>
          ))}
        </div>
        <div className="grid grid-cols-1 gap-2 mt-2">
            <Button className="h-12 text-lg col-span-3 bg-green-600/80 hover:bg-green-600 text-white relative" onClick={() => placeBet('number', 0)}>
                0
                {bets['number-0'] && <Badge className="absolute -top-2 -right-2 p-1 text-xs bg-yellow-400 text-black">{bets['number-0']! / betAmount}</Badge>}
            </Button>
        </div>
        <div className="grid grid-cols-2 gap-2 mt-2">
            <Button className="h-12 text-lg bg-destructive/80 hover:bg-destructive relative" onClick={() => placeBet('red')}>
                Red {bets.red && <Badge variant="secondary" className="ml-2">{bets.red}</Badge>}
            </Button>
            <Button className="h-12 text-lg bg-foreground text-background hover:bg-black relative" onClick={() => placeBet('black')}>
                Black {bets.black && <Badge variant="secondary" className="ml-2">{bets.black}</Badge>}
            </Button>
        </div>
      </div>
    );
  };

  return (
    <div className="container mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:py-12">
      <div className="relative mb-4">
        <Button asChild variant="outline" size="icon" className="absolute top-0 left-0 z-10">
          <Link href="/games">
            <ArrowLeft className="h-4 w-4" />
          </Link>
        </Button>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-12">
        
        {/* Game Controls */}
        <div className="lg:col-span-1">
          <Card className="bg-card/80 backdrop-blur-lg">
            <CardHeader>
              <CardTitle>Roulette</CardTitle>
              <CardDescription>Place your bets and spin the wheel!</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
               <div className="space-y-2">
                <Label htmlFor="balance" className="flex items-center gap-2"><Wallet/> Your Balance</Label>
                <Input id="balance" value={`PKR ${balance.toFixed(2)}`} readOnly disabled />
              </div>
              <div className="space-y-2">
                <Label htmlFor="bet-amount" className="flex items-center gap-2"><HandCoins />Bet Amount (PKR)</Label>
                <Input
                  id="bet-amount"
                  type="number"
                  value={betAmount}
                  onChange={(e) => setBetAmount(Math.max(1, parseInt(e.target.value) || 1))}
                  disabled={spinning}
                />
              </div>
              <Card className="p-2 bg-muted/50">
                <p className="text-center text-sm font-bold">Total Bet: PKR {totalBet.toFixed(2)}</p>
                 {Object.keys(bets).length > 0 && 
                    <div className="text-xs text-center text-muted-foreground truncate p-1">
                        {Object.entries(bets).map(([key, value]) => `${key}: ${value}`).join(', ')}
                    </div>
                }
              </Card>

              <div className="flex gap-2">
                <Button onClick={handleSpin} disabled={spinning || totalBet === 0} className="w-full bg-gradient-primary font-bold text-primary-foreground h-12 text-lg">
                  {spinning ? <RotateCw className="mr-2 animate-spin" /> : null}
                  {spinning ? 'Spinning...' : 'Spin'}
                </Button>
                <Button variant="secondary" onClick={() => setBets({})} disabled={spinning || totalBet === 0}>Clear</Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Game Area */}
        <div className="lg:col-span-2 space-y-4">
            <Card className="bg-card/80 backdrop-blur-lg flex flex-col items-center justify-center p-6 min-h-[300px] relative overflow-hidden">
                  <ResultOverlay message={resultMessage} visible={!!resultMessage} type={resultType} />
                 <div className="absolute top-4 -translate-x-1/2 left-1/2 z-20">
                    <div className="w-0 h-0 border-l-[10px] border-l-transparent border-r-[10px] border-r-transparent border-t-[15px] border-t-primary drop-shadow-lg"></div>
                 </div>
                 <div className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-full border-8 border-primary/50 shadow-2xl overflow-hidden">
                    <div
                        className="absolute w-full h-full transition-transform duration-[5000ms] ease-out"
                        style={{ transform: `rotate(${rotation}deg)` }}
                    >
                        {ROULETTE_NUMBERS.map((num, index) => {
                            const angle = index * (360 / ROULETTE_NUMBERS.length);
                            const color = NUMBER_COLORS[num];
                            return (
                                <div
                                key={`${num}-${index}`}
                                className="absolute top-0 left-1/2 w-1/2 h-1/2 origin-bottom-left"
                                style={{ transform: `rotate(${angle}deg)` }}
                                >
                                <div className={cn(
                                    "w-full h-full flex items-center justify-center font-bold text-lg text-white",
                                    "border-r-2 border-r-background/20",
                                    color === 'red' && 'bg-destructive',
                                    color === 'black' && 'bg-foreground',
                                    color === 'green' && 'bg-emerald-600',
                                )}>
                                    <span style={{transform: `rotate(90deg)`}}>{num}</span>
                                </div>
                                </div>
                            );
                        })}
                    </div>
                     <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full bg-background border-4 border-primary flex items-center justify-center">
                        <div className="w-8 h-8 rounded-full bg-muted shadow-inner"/>
                     </div>
                 </div>
                 <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
                    {result !== null && !spinning && (
                         <Badge className={cn("text-2xl font-bold px-4 py-2 rounded-full",
                            "transition-all delay-500",
                            NUMBER_COLORS[result] === 'red' && 'bg-destructive text-white',
                            NUMBER_COLORS[result] === 'black' && 'bg-black text-white',
                            NUMBER_COLORS[result] === 'green' && 'bg-emerald-600 text-white',
                         )}>
                            {result}
                         </Badge>
                    )}
                 </div>
            </Card>
            {renderBettingBoard()}
        </div>
      </div>
    </div>
  );
}

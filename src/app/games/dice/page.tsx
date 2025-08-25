

"use client";

import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dice1, Dice2, Dice3, Dice4, Dice5, Dice6, RotateCw, ArrowLeft, Wallet, HandCoins } from "lucide-react";
import { cn } from '@/lib/utils';
import Link from 'next/link';

const diceIcons = [
  <Dice1 key="1" className="size-full" />,
  <Dice2 key="2" className="size-full" />,
  <Dice3 key="3" className="size-full" />,
  <Dice4 key="4" className="size-full" />,
  <Dice5 key="5" className="size-full" />,
  <Dice6 key="6" className="size-full" />,
];

const ResultOverlay = ({ message, visible, type }: { message: string | null; visible: boolean; type: 'win' | 'lose' | null }) => (
    <div className={cn(
        "absolute inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center transition-opacity duration-300 z-20",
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


export default function DiceGamePage() {
  const [betAmount, setBetAmount] = useState(10);
  const [winChance, setWinChance] = useState(50);
  const [dice, setDice] = useState([1, 1]);
  const [rolling, setRolling] = useState(false);
  const [balance, setBalance] = useState(1000);
  const [resultMessage, setResultMessage] = useState<string | null>(null);
  const [resultType, setResultType] = useState<'win' | 'lose' | null>(null);


  const multiplier = (95 / winChance).toFixed(2); // Using 95 for a house edge
  const rollUnder = ((winChance / 100) * 99).toFixed(2);

  const handleRoll = () => {
    if (betAmount > balance) {
        setResultMessage("Insufficient Balance");
        setResultType('lose');
        setTimeout(() => {
             setResultMessage(null);
             setResultType(null);
        }, 2000);
        return;
    }

    setRolling(true);
    setResultMessage(null);
    setResultType(null);
    setBalance(prev => prev - betAmount);


    let rollCount = 0;
    const rollInterval = setInterval(() => {
      const newDice1 = Math.floor(Math.random() * 6) + 1;
      const newDice2 = Math.floor(Math.random() * 6) + 1;
      setDice([newDice1, newDice2]);
      rollCount++;
      if (rollCount > 10) {
        clearInterval(rollInterval);
        setRolling(false);
        const luckyNumber = Math.random() * 100;

        if (luckyNumber < winChance) {
          const winnings = betAmount * parseFloat(multiplier);
          setBalance(prev => prev + winnings);
          setResultMessage(`You Won ${winnings.toFixed(2)}!`);
          setResultType('win');

        } else {
          setResultMessage('You Lost!');
          setResultType('lose');
        }
        setTimeout(() => {
             setResultMessage(null);
             setResultType(null);
        }, 2000);
      }
    }, 100);
  };

  return (
    <div className="container mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:py-12">
       <div className="relative mb-4">
        <Button asChild variant="outline" size="icon" className="absolute top-0 left-0 z-10">
          <Link href="/games">
            <ArrowLeft className="h-4 w-4" />
          </Link>
        </Button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
        {/* Game Controls */}
        <div className="md:col-span-1">
          <Card className="bg-card/80 backdrop-blur-lg">
            <CardHeader>
              <CardTitle>Dice Game</CardTitle>
              <CardDescription>Place your bet and roll the dice!</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="balance" className="flex items-center gap-2"><Wallet/> Your Balance</Label>
                <Input id="balance" value={`PKR ${balance.toFixed(2)}`} readOnly disabled />
              </div>
              <div className="space-y-2">
                <Label htmlFor="bet-amount" className="flex items-center gap-2"><HandCoins/> Bet Amount (PKR)</Label>
                <Input
                  id="bet-amount"
                  type="number"
                  value={betAmount}
                  onChange={(e) => setBetAmount(Math.max(0, parseInt(e.target.value) || 0))}
                  disabled={rolling}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="win-chance">Win Chance ({winChance}%)</Label>
                <Input
                  id="win-chance"
                  type="range"
                  min="1"
                  max="95"
                  value={winChance}
                  onChange={(e) => setWinChance(parseInt(e.target.value))}
                  disabled={rolling}
                  className="p-0"
                />
              </div>
              <div className="grid grid-cols-2 gap-4 text-center">
                  <div>
                      <p className="text-sm text-muted-foreground">Multiplier</p>
                      <p className="font-bold text-lg">{multiplier}x</p>
                  </div>
                   <div>
                      <p className="text-sm text-muted-foreground">Roll Under</p>
                      <p className="font-bold text-lg">{rollUnder}</p>
                  </div>
              </div>
              <Button onClick={handleRoll} disabled={rolling} className="w-full bg-gradient-primary font-bold text-primary-foreground h-12 text-lg">
                {rolling ? <RotateCw className="mr-2 animate-spin" /> : null}
                {rolling ? 'Rolling...' : 'Roll Dice'}
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Game Area */}
        <div className="md:col-span-2">
          <Card className="relative bg-card/80 backdrop-blur-lg flex items-center justify-center min-h-[300px] md:min-h-full overflow-hidden">
             <ResultOverlay message={resultMessage} visible={!!resultMessage} type={resultType} />
            <CardContent className="p-6 text-center">
              <div className="flex justify-center gap-4 md:gap-8">
                <div className={cn("size-24 md:size-32 text-primary transition-transform duration-300", rolling && "animate-spin")}>{diceIcons[dice[0] - 1]}</div>
                <div className={cn("size-24 md:size-32 text-primary transition-transform duration-300", rolling && "animate-spin")}>{diceIcons[dice[1] - 1]}</div>
              </div>
              <div className="mt-6 h-6">
                {!resultMessage && !rolling && <p className="text-muted-foreground">Roll the dice to start!</p>}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

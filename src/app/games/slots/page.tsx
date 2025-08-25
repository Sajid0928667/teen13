

"use client";

import { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from '@/lib/utils';
import { RotateCw, Wallet, HandCoins, Award, ArrowLeft } from "lucide-react";
import Link from 'next/link';

const SYMBOLS = ['🍒', '🍊', '🍋', '🍉', '🍇', '⭐', '💎'];
const PAYOUTS: { [key: string]: number } = {
  '🍒': 5,
  '🍊': 10,
  '🍋': 15,
  '🍉': 20,
  '🍇': 25,
  '⭐': 50,
  '💎': 100,
};

const REELS_COUNT = 3;

const ResultOverlay = ({ message, visible, type }: { message: string | null; visible: boolean; type: 'win' | 'lose' | null }) => (
    <div className={cn(
        "absolute inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center transition-opacity duration-300 z-20",
        visible ? "opacity-100" : "opacity-0 pointer-events-none"
    )}>
        <p className={cn(
          "font-headline text-4xl sm:text-5xl drop-shadow-lg text-center",
           type === 'win' ? 'text-yellow-400' : 'text-white'
        )}>
          {message}
        </p>
    </div>
);


export default function SlotsPage() {
  const [balance, setBalance] = useState(1000);
  const [betAmount, setBetAmount] = useState(10);
  const [reels, setReels] = useState(Array(REELS_COUNT).fill('❓'));
  const [spinning, setSpinning] = useState(false);
  const [resultMessage, setResultMessage] = useState<string | null>(null);
  const [resultType, setResultType] = useState<'win' | 'lose' | null>(null);

  const handleSpin = () => {
    if (spinning) return;
    if (betAmount > balance) {
      setResultMessage("Insufficient Balance");
      setResultType('lose');
      setTimeout(() => setResultMessage(null), 2000);
      return;
    }

    setSpinning(true);
    setResultMessage(null);
    setResultType(null);
    setBalance(prev => prev - betAmount);

    let spinCount = 0;
    const spinInterval = setInterval(() => {
      setReels(prev => prev.map(() => SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)]));
      spinCount++;
      if (spinCount > 15) {
        clearInterval(spinInterval);
        endSpin();
      }
    }, 100);
  };
  
  const endSpin = () => {
    const finalReels = Array(REELS_COUNT).fill(0).map(() => SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)]);
    setReels(finalReels);
    
    const isWin = finalReels.every(symbol => symbol === finalReels[0]);
    if (isWin) {
      const symbol = finalReels[0];
      const payout = PAYOUTS[symbol] || 0;
      const winnings = betAmount * payout;
      setBalance(prev => prev + winnings);
      const message = `JACKPOT! You won PKR ${winnings.toFixed(2)}!`;
      setResultMessage(message);
      setResultType('win');
    } else {
        const message = 'Better luck next time!';
        setResultMessage(message);
        setResultType('lose');
    }

    setTimeout(() => {
        setResultMessage(null);
        setResultType(null);
        setSpinning(false);
    }, 2000);
  }

  useEffect(() => {
    const styleSheet = document.createElement("style");
    styleSheet.type = "text/css";
    styleSheet.innerText = `
      @keyframes spin-reel {
        from { transform: translateY(-100%); }
        to { transform: translateY(0); }
      }
      .animate-spin-reel {
        animation: spin-reel 0.1s linear infinite;
      }
    `;
    document.head.appendChild(styleSheet);
    return () => {
      document.head.removeChild(styleSheet);
    }
  }, []);

  return (
    <div className="container mx-auto max-w-2xl px-4 py-8 sm:px-6 lg:py-12">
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
              <CardTitle className="flex items-center gap-2"><Award /> Slots Game</CardTitle>
              <CardDescription>Spin the reels to win!</CardDescription>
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
                  onChange={(e) => setBetAmount(Math.max(1, parseInt(e.target.value) || 1))}
                  disabled={spinning}
                />
              </div>
              <Button onClick={handleSpin} disabled={spinning} className="w-full h-14 text-xl bg-gradient-primary font-bold text-primary-foreground">
                {spinning ? <RotateCw className="mr-2 animate-spin" /> : null}
                {spinning ? 'Spinning...' : 'Spin'}
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Game Area */}
        <div className="md:col-span-2">
          <Card className="relative bg-card/80 backdrop-blur-lg flex flex-col items-center justify-center min-h-[300px] md:min-h-full p-6 space-y-6 overflow-hidden">
            <ResultOverlay message={resultMessage} visible={!!resultMessage} type={resultType} />
            <div className="flex w-full items-center justify-center gap-2 sm:gap-4 rounded-lg bg-muted/50 p-4 border-2 border-primary/20 shadow-inner">
                {reels.map((symbol, index) => (
                    <div 
                        key={index} 
                        className="flex h-20 w-20 sm:h-24 sm:w-24 items-center justify-center rounded-md bg-background text-5xl sm:text-6xl shadow-md font-bold overflow-hidden"
                    >
                        <div className={cn(spinning && 'animate-spin-reel')}>
                            {symbol}
                        </div>
                    </div>
                ))}
            </div>
            {!resultMessage && !spinning && (
                <div className="text-center text-muted-foreground">
                    Place your bet and spin!
                </div>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
}

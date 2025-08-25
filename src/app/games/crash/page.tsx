

"use client";

import { useState, useEffect, useRef } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from '@/lib/utils';
import { Rocket, Wallet, HandCoins, ArrowLeft } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import Link from 'next/link';

type GameState = 'betting' | 'running' | 'crashed';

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

export default function CrashPage() {
  const [balance, setBalance] = useState(1000);
  const [betAmount, setBetAmount] = useState(10);
  const [gameState, setGameState] = useState<GameState>('betting');
  const [multiplier, setMultiplier] = useState(1.00);
  const [chartData, setChartData] = useState<{time: number, multiplier: number}[]>([]);
  const [resultMessage, setResultMessage] = useState<string | null>(null);
  const [resultType, setResultType] = useState<'win' | 'lose' | null>(null);
  
  const gameInterval = useRef<NodeJS.Timeout | null>(null);
  const startTime = useRef<number>(0);

  const handleBet = () => {
    if (betAmount > balance) {
        setResultMessage("Insufficient Balance");
        setResultType('lose');
        setTimeout(() => setResultMessage(null), 2000);
        return;
    }

    setBalance(prev => prev - betAmount);
    setGameState('running');
  };

  const handleCashOut = () => {
    if (gameState !== 'running') return;
    
    const winnings = betAmount * multiplier;
    setBalance(prev => prev + winnings);
    setResultMessage(`You Won ${winnings.toFixed(2)} PKR!`);
    setResultType('win');
    setGameState('crashed');
  };

  const resetGame = () => {
    if (gameInterval.current) clearInterval(gameInterval.current);
    setMultiplier(1.00);
    setChartData([{time: 0, multiplier: 1}]);
    setGameState('betting');
    setResultMessage(null);
    setResultType(null);
  }

  useEffect(() => {
    if (gameState === 'running') {
      const crashPoint = 1 + Math.random() * 10; // Crashes between 1x and 11x
      startTime.current = Date.now();
      setChartData([{time: 0, multiplier: 1}]);

      gameInterval.current = setInterval(() => {
        const elapsedTime = (Date.now() - startTime.current) / 1000;
        const currentMultiplier = parseFloat(Math.pow(1.05, elapsedTime).toFixed(2));
        
        setMultiplier(currentMultiplier);
        setChartData(prev => [...prev, { time: elapsedTime, multiplier: currentMultiplier }]);

        if (currentMultiplier >= crashPoint) {
            setResultMessage(`Crashed @ ${currentMultiplier.toFixed(2)}x`);
            setResultType('lose');
            setGameState('crashed');
        }
      }, 100);
    } else if (gameState === 'crashed') {
        if (gameInterval.current) clearInterval(gameInterval.current);
        // Wait 3 seconds before resetting for the next round
        setTimeout(resetGame, 3000);
    }

    return () => {
      if (gameInterval.current) clearInterval(gameInterval.current);
    };
  }, [gameState]);


  const getButton = () => {
      switch(gameState) {
          case 'betting':
              return <Button onClick={handleBet} className="w-full h-16 text-xl bg-gradient-primary font-bold text-primary-foreground">Place Bet</Button>;
          case 'running':
              return <Button onClick={handleCashOut} className="w-full h-16 text-xl bg-emerald-600 hover:bg-emerald-700 font-bold text-white">Cash Out @ {multiplier.toFixed(2)}x</Button>;
          case 'crashed':
              return <Button disabled className="w-full h-16 text-xl bg-destructive font-bold text-destructive-foreground">Crashed @ {multiplier.toFixed(2)}x</Button>;
      }
  }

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
              <CardTitle className="flex items-center gap-2"><Rocket /> Crash Game</CardTitle>
              <CardDescription>Cash out before the rocket crashes!</CardDescription>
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
                  disabled={gameState !== 'betting'}
                />
              </div>
              {getButton()}
            </CardContent>
          </Card>
        </div>

        {/* Game Area */}
        <div className="md:col-span-2">
          <Card className="relative bg-card/80 backdrop-blur-lg flex flex-col items-center justify-center min-h-[300px] md:min-h-full p-4 overflow-hidden">
             <ResultOverlay message={resultMessage} visible={!!resultMessage} type={resultType} />
             <div 
                className={cn(
                    "absolute inset-0 flex items-center justify-center transition-opacity duration-500",
                    gameState === 'running' ? 'opacity-100' : 'opacity-0'
                )}
             >
                <Rocket className="size-24 md:size-32 text-primary animate-float" />
            </div>
            <div className={cn(
                "absolute inset-0 flex items-center justify-center transition-opacity duration-500 pointer-events-none",
                gameState === 'crashed' && !resultMessage ? 'opacity-100' : 'opacity-0'
            )}>
                 <div className="text-center">
                    <p className="font-headline text-destructive text-4xl sm:text-6xl">CRASHED</p>
                    <p className="font-bold text-destructive text-2xl sm:text-4xl">@{multiplier.toFixed(2)}x</p>
                 </div>
            </div>
             <div className="absolute top-4 right-4 text-center z-10">
                <p className="text-sm text-muted-foreground">Multiplier</p>
                <p className={cn("font-headline text-5xl font-bold transition-colors", gameState === 'running' ? 'text-gradient-primary' : 'text-muted-foreground')}>{multiplier.toFixed(2)}x</p>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border) / 0.5)" />
                <XAxis dataKey="time" type="number" domain={[0, 'dataMax']} unit="s" tick={{fill: 'hsl(var(--muted-foreground))'}} tickLine={{stroke: 'hsl(var(--muted-foreground))'}}/>
                <YAxis dataKey="multiplier" type="number" domain={[1, 'dataMax + 1']} unit="x" allowDecimals={false} tick={{fill: 'hsl(var(--muted-foreground))'}} tickLine={{stroke: 'hsl(var(--muted-foreground))'}}/>
                <Tooltip 
                    contentStyle={{
                        backgroundColor: 'hsl(var(--background) / 0.8)',
                        borderColor: 'hsl(var(--border))',
                        color: 'hsl(var(--foreground))',
                        backdropFilter: 'blur(4px)'
                    }}
                    labelStyle={{ color: 'hsl(var(--foreground))' }}
                    itemStyle={{ color: 'hsl(var(--primary))' }}
                />
                <Line type="monotone" dataKey="multiplier" stroke="hsl(var(--primary))" strokeWidth={4} dot={false} isAnimationActive={false} />
              </LineChart>
            </ResponsiveContainer>
          </Card>
        </div>
      </div>
    </div>
  );
}

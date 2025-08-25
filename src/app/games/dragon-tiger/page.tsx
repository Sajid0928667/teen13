

"use client";

import { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from '@/lib/utils';
import { Handshake, Wallet, HandCoins, Scale, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

const CARD_RANKS = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];
const getCardValue = (rank: string) => {
    if (rank === 'A') return 1;
    if (rank === 'K') return 13;
    if (rank === 'Q') return 12;
    if (rank === 'J') return 11;
    return parseInt(rank);
}

type GameState = 'betting' | 'dealing' | 'result';
type BetOption = 'dragon' | 'tiger' | 'tie';

const TigerIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M12.5 4.5c2.5-1 5-1 7 0 2 1 3 3 3 5 0 2.5-1 5-3 6.5s-4.5 2-7 1.5c-2.5-.5-5-2-6.5-4.5S1 9 2.5 6.5c1.5-2.5 4-4 6.5-4.5" />
        <path d="M18.5 6.5c.5.5.5 1.5 0 2" />
        <path d="M15.5 15.5c.5.5.5 1.5 0 2" />
        <path d="M12.5 19.5c.5.5.5 1.5 0 2" />
        <path d="M10 12c-2 0-3 1-3 2.5s1 2.5 3 2.5" />
        <path d="M14 12c2 0 3 1 3 2.5s-1 2.5-3 2.5" />
        <path d="M12 12v3.5" />
        <path d="M9 7.5c-1-.5-2-1-2.5-2" />
        <path d="M15 7.5c1-.5 2-1 2.5-2" />
    </svg>
);

const DragonIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M12 2a10 10 0 1 0 10 10H12V2z"/>
        <path d="M22 12c0 5.52-4.48 10-10 10"/>
        <path d="M2 12c0-5.52 4.48-10 10-10"/>
        <path d="M12 2v10h10"/>
        <path d="M12 12L6 6"/>
        <path d="M12 12l6 6"/>
    </svg>
);


const CardDisplay = ({ cardRank, flipped, isWinner }: { cardRank: string | null, flipped: boolean, isWinner: boolean }) => {
    return (
        <div className={cn("relative w-32 h-44 sm:w-40 sm:h-56 rounded-lg shadow-lg transition-transform duration-500", flipped && '[transform:rotateY(180deg)]')}>
             <div className="absolute inset-0">
                <Image src="/images/card-back.png" alt="Card Back" layout="fill" className="object-cover rounded-lg" />
             </div>
             <div className={cn("absolute inset-0 [transform:rotateY(180deg)] [backface-visibility:hidden]", isWinner && "shadow-lg shadow-yellow-400/50 ring-2 ring-yellow-400 rounded-lg")}>
                {cardRank && <Image src={`/images/cards/${cardRank}.png`} alt={`Card ${cardRank}`} layout="fill" className="object-cover rounded-lg" />}
             </div>
        </div>
    );
};

const ResultOverlay = ({ message, visible }: { message: string | null, visible: boolean }) => (
    <div className={cn(
        "absolute inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center transition-opacity duration-300 z-20",
        visible ? "opacity-100" : "opacity-0 pointer-events-none"
    )}>
        <p className="font-headline text-4xl text-white drop-shadow-lg text-center">{message}</p>
    </div>
);


export default function DragonTigerPage() {
  const [balance, setBalance] = useState(1000);
  const [betAmount, setBetAmount] = useState(10);
  const [placedBet, setPlacedBet] = useState<BetOption | null>(null);
  const [gameState, setGameState] = useState<GameState>('betting');
  
  const [dragonCard, setDragonCard] = useState<string | null>(null);
  const [tigerCard, setTigerCard] = useState<string | null>(null);
  const [winner, setWinner] = useState<BetOption | null>(null);
  const [resultMessage, setResultMessage] = useState<string | null>(null);


  const handlePlaceBet = (option: BetOption) => {
    if (gameState !== 'betting') return;
    if (betAmount > balance) {
        setResultMessage("Insufficient Balance");
        setTimeout(() => setResultMessage(null), 2000);
        return;
    }
    setPlacedBet(option);
    setBalance(prev => prev - betAmount);
    setGameState('dealing');
  };

  useEffect(() => {
    if (gameState === 'dealing') {
        const dealTimeout = setTimeout(() => {
            const dRank = CARD_RANKS[Math.floor(Math.random() * CARD_RANKS.length)];
            const tRank = CARD_RANKS[Math.floor(Math.random() * CARD_RANKS.length)];

            setDragonCard(dRank);
            setTigerCard(tRank);

            const dragonValue = getCardValue(dRank);
            const tigerValue = getCardValue(tRank);
            
            let currentWinner: BetOption | null = null;
            let winnings = 0;
            let message = "";

            if (dragonValue > tigerValue) {
                currentWinner = 'dragon';
                if (placedBet === 'dragon') {
                    winnings = betAmount * 2;
                    message = "You Won!";
                } else {
                    message = "Dragon Wins!";
                }
            } else if (tigerValue > dragonValue) {
                currentWinner = 'tiger';
                 if (placedBet === 'tiger') {
                     winnings = betAmount * 2;
                     message = "You Won!";
                 } else {
                    message = "Tiger Wins!";
                 }
            } else {
                currentWinner = 'tie';
                if (placedBet === 'tie') {
                    winnings = betAmount * 9; // 8:1 payout + original bet
                    message = "You Won on a Tie!";
                } else {
                   winnings = betAmount / 2; // Push, return half of original bet
                   message = "Tie! Half Bet Returned.";
                }
            }
            
            setWinner(currentWinner);
            setResultMessage(message);

            if (winnings > 0) {
                setBalance(prev => prev + winnings);
            }

            setGameState('result');

        }, 2000); // Shorter dealing time

        return () => clearTimeout(dealTimeout);
    } else if (gameState === 'result') {
        const resetTimeout = setTimeout(() => {
            setGameState('betting');
            setPlacedBet(null);
            setDragonCard(null);
            setTigerCard(null);
            setWinner(null);
            setResultMessage(null);
        }, 3000);
        return () => clearTimeout(resetTimeout);
    }
  }, [gameState, betAmount, placedBet]);

  return (
    <div className="container mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:py-12 flex flex-col h-full">
       <div className="relative mb-4">
        <Button asChild variant="outline" size="icon" className="absolute top-0 left-0 z-10">
          <Link href="/games">
            <ArrowLeft className="h-4 w-4" />
          </Link>
        </Button>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-12 flex-grow">
        
        {/* Game Area */}
        <div className="lg:col-span-2 order-first lg:order-last">
          <Card className="relative bg-card/80 backdrop-blur-lg flex flex-col items-center justify-around min-h-[400px] md:min-h-full p-4 sm:p-6 space-y-4 overflow-hidden">
             <ResultOverlay message={resultMessage} visible={gameState === 'result'} />
             <div className="flex flex-col sm:flex-row items-center justify-around w-full gap-4 sm:gap-8 [perspective:1000px]">
                <div className="flex flex-col items-center gap-2">
                    <h2 className="font-headline text-2xl text-destructive flex items-center gap-2"><DragonIcon/> Dragon</h2>
                    <CardDisplay cardRank={dragonCard} flipped={!!dragonCard} isWinner={winner === 'dragon'} />
                </div>
                <div className="font-bold text-4xl text-muted-foreground my-4 sm:my-0">VS</div>
                 <div className="flex flex-col items-center gap-2">
                    <h2 className="font-headline text-2xl text-orange-500 flex items-center gap-2"><TigerIcon/> Tiger</h2>
                    <CardDisplay cardRank={tigerCard} flipped={!!tigerCard} isWinner={winner === 'tiger'} />
                </div>
             </div>
             {gameState === 'dealing' && <div className="text-muted-foreground animate-pulse">Dealing cards...</div>}
             {gameState === 'betting' && <div className="text-muted-foreground">Place your bet to start the next round!</div>}
          </Card>
        </div>

        {/* Game Controls */}
        <div className="lg:col-span-1 order-last lg:order-first">
          <Card className="bg-card/80 backdrop-blur-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Scale /> Dragon Tiger</CardTitle>
              <CardDescription>Bet on which hand will be higher.</CardDescription>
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
                  disabled={gameState !== 'betting'}
                />
              </div>
               { gameState === 'betting' ? (
                <div className="grid grid-cols-1 gap-2">
                    <Button 
                        onClick={() => handlePlaceBet('dragon')} 
                        className="w-full h-12 text-base border-destructive text-destructive hover:bg-destructive hover:text-destructive-foreground"
                        variant='outline'
                    >
                        <DragonIcon className="mr-2"/> Bet on Dragon (1:1)
                    </Button>
                    <Button 
                        onClick={() => handlePlaceBet('tiger')} 
                        variant='outline'
                        className="w-full h-12 text-base border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-white"
                    >
                        <TigerIcon className="mr-2"/> Bet on Tiger (1:1)
                    </Button>
                    <Button 
                        onClick={() => handlePlaceBet('tie')} 
                        variant='outline'
                        className="w-full h-12 text-base border-yellow-500 text-yellow-500 hover:bg-yellow-500 hover:text-white"
                    >
                        <Handshake className="mr-2"/> Bet on Tie (8:1)
                    </Button>
                </div>
               ) : (
                <div className='text-center text-muted-foreground p-4'>
                    Bet placed on <span className="font-bold capitalize">{placedBet}</span>. Waiting for result...
                </div>
               )
            }
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

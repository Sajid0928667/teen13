
'use client'

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { useToast } from "@/hooks/use-toast";
import { Gem, Dices, Disc, Rocket, Sigma } from 'lucide-react';

const games = [
  { id: 'dice', name: 'Dice', icon: Dices },
  { id: 'roulette', name: 'Roulette', icon: Disc },
  { id: 'crash', name: 'Crash', icon: Rocket },
  { id: 'slots', name: 'Slots', icon: Sigma },
];

export default function GameControlPage() {
  const { toast } = useToast();
  const [bias, setBias] = useState<{ [key: string]: number }>({
    dice: 0,
    roulette: 0,
    crash: 0,
    slots: 0,
  });
  const [forceOutcome, setForceOutcome] = useState<{ [key: string]: string }>({
    dice: '',
    roulette: '',
    crash: '',
    slots: '',
  });
  const [biasEnabled, setBiasEnabled] = useState(true);

  const handleForce = (gameId: string) => {
    toast({
      title: `Outcome Forced for ${gameId}`,
      description: `Next result will be influenced by: ${forceOutcome[gameId]}`,
    });
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Game Control</h1>
        <div className="flex items-center space-x-2">
          <Label htmlFor="bias-switch">Enable Outcome Bias</Label>
          <Switch id="bias-switch" checked={biasEnabled} onCheckedChange={setBiasEnabled} />
        </div>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {games.map(game => (
          <Card key={game.id} className={!biasEnabled ? 'opacity-50 pointer-events-none' : ''}>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><game.icon /> {game.name}</CardTitle>
              <CardDescription>Adjust outcome probabilities for testing.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-3">
                <Label>Outcome Bias ({bias[game.id]}%)</Label>
                <Slider
                  value={[bias[game.id]]}
                  onValueChange={(value) => setBias(prev => ({...prev, [game.id]: value[0]}))}
                  max={20}
                  step={1}
                  disabled={!biasEnabled}
                />
              </div>
              <div className="space-y-2">
                <Label>Force Next Outcome</Label>
                <div className="flex gap-2">
                  <Input 
                    placeholder="e.g., Red, 1.7, 777" 
                    value={forceOutcome[game.id]}
                    onChange={(e) => setForceOutcome(prev => ({...prev, [game.id]: e.target.value}))}
                    disabled={!biasEnabled}
                  />
                  <Button onClick={() => handleForce(game.id)} disabled={!biasEnabled}>Force</Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}

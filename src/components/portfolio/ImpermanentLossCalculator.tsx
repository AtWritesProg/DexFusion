import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Calculator, AlertTriangle } from "lucide-react";

export function ImpermanentLossCalculator() {
  const [initialPrice, setInitialPrice] = useState("");
  const [currentPrice, setCurrentPrice] = useState("");
  const [amount, setAmount] = useState("");
  const [impermanentLoss, setImpermanentLoss] = useState<number | null>(null);

  const calculateIL = () => {
    const initial = parseFloat(initialPrice);
    const current = parseFloat(currentPrice);
    const amt = parseFloat(amount);

    if (!initial || !current || !amt) return;

    // Simplified IL calculation
    const priceRatio = current / initial;
    const il = (2 * Math.sqrt(priceRatio)) / (1 + priceRatio) - 1;
    const ilPercentage = il * 100;
    
    setImpermanentLoss(ilPercentage);
  };

  const reset = () => {
    setInitialPrice("");
    setCurrentPrice("");
    setAmount("");
    setImpermanentLoss(null);
  };

  return (
    <div className="space-y-4">
      <div className="space-y-3">
        <div>
          <label className="text-sm font-medium text-muted-foreground">
            Initial Token Price ($)
          </label>
          <Input
            type="number"
            placeholder="1,856.42"
            value={initialPrice}
            onChange={(e) => setInitialPrice(e.target.value)}
            className="glass-card border-white/20 mt-1"
          />
        </div>

        <div>
          <label className="text-sm font-medium text-muted-foreground">
            Current Token Price ($)
          </label>
          <Input
            type="number"
            placeholder="2,145.67"
            value={currentPrice}
            onChange={(e) => setCurrentPrice(e.target.value)}
            className="glass-card border-white/20 mt-1"
          />
        </div>

        <div>
          <label className="text-sm font-medium text-muted-foreground">
            LP Token Amount
          </label>
          <Input
            type="number"
            placeholder="1.5"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="glass-card border-white/20 mt-1"
          />
        </div>

        <div className="flex space-x-2">
          <Button 
            onClick={calculateIL}
            className="flex-1 glass-button"
            size="sm"
          >
            <Calculator className="w-4 h-4 mr-2" />
            Calculate
          </Button>
          <Button 
            onClick={reset}
            variant="outline"
            className="glass-button"
            size="sm"
          >
            Reset
          </Button>
        </div>
      </div>

      {impermanentLoss !== null && (
        <>
          <Separator className="bg-white/10" />
          <Card className={`p-4 border ${
            impermanentLoss < 0 
              ? "border-destructive/30 bg-destructive/10" 
              : "border-success/30 bg-success/10"
          }`}>
            <div className="flex items-center space-x-2 mb-2">
              <AlertTriangle className={`w-4 h-4 ${
                impermanentLoss < 0 ? "text-destructive" : "text-success"
              }`} />
              <span className="font-semibold">Impermanent Loss</span>
            </div>
            <div className={`text-2xl font-bold ${
              impermanentLoss < 0 ? "text-destructive" : "text-success"
            }`}>
              {impermanentLoss > 0 ? "+" : ""}{impermanentLoss.toFixed(2)}%
            </div>
            <p className="text-xs text-muted-foreground mt-2">
              {impermanentLoss < 0 
                ? "You would have more value holding tokens separately"
                : "LP position is performing better than holding separately"
              }
            </p>
          </Card>
        </>
      )}

      <div className="text-xs text-muted-foreground space-y-1">
        <p>• Impermanent loss occurs when token prices diverge</p>
        <p>• This is a simplified calculation for educational purposes</p>
        <p>• Consider fees earned when evaluating LP positions</p>
      </div>
    </div>
  );
}
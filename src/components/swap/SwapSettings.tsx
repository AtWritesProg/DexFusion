import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Clock, Percent } from "lucide-react";

export function SwapSettings() {
  const [slippage, setSlippage] = useState("0.5");
  const [deadline, setDeadline] = useState("20");
  const [customSlippage, setCustomSlippage] = useState("");

  const presetSlippages = ["0.1", "0.5", "1.0"];

  const handleSlippageSelect = (value: string) => {
    setSlippage(value);
    setCustomSlippage("");
  };

  const handleCustomSlippage = (value: string) => {
    setCustomSlippage(value);
    setSlippage(value);
  };

  return (
    <Card className="glass-card border-white/10 p-4">
      <div className="space-y-4">
        {/* Slippage Tolerance */}
        <div>
          <div className="flex items-center space-x-2 mb-3">
            <Percent className="w-4 h-4" />
            <span className="font-medium">Slippage Tolerance</span>
          </div>
          
          <div className="flex items-center space-x-2">
            {presetSlippages.map((preset) => (
              <Button
                key={preset}
                variant={slippage === preset && !customSlippage ? "default" : "outline"}
                size="sm"
                onClick={() => handleSlippageSelect(preset)}
                className="glass-button text-xs"
              >
                {preset}%
              </Button>
            ))}
            
            <div className="relative flex-1">
              <Input
                type="number"
                placeholder="Custom"
                value={customSlippage}
                onChange={(e) => handleCustomSlippage(e.target.value)}
                className="glass-card border-white/20 text-center pr-6"
                step="0.1"
                min="0"
                max="50"
              />
              <span className="absolute right-2 top-1/2 transform -translate-y-1/2 text-xs text-muted-foreground">
                %
              </span>
            </div>
          </div>
          
          <p className="text-xs text-muted-foreground mt-2">
            Your transaction will revert if the price changes unfavorably by more than this percentage.
          </p>
        </div>

        <Separator className="bg-white/10" />

        {/* Transaction Deadline */}
        <div>
          <div className="flex items-center space-x-2 mb-3">
            <Clock className="w-4 h-4" />
            <span className="font-medium">Transaction Deadline</span>
          </div>
          
          <div className="flex items-center space-x-2">
            <Input
              type="number"
              value={deadline}
              onChange={(e) => setDeadline(e.target.value)}
              className="glass-card border-white/20 w-20 text-center"
              min="1"
              max="4320"
            />
            <span className="text-sm text-muted-foreground">minutes</span>
          </div>
          
          <p className="text-xs text-muted-foreground mt-2">
            Your transaction will revert if it is pending for more than this long.
          </p>
        </div>
      </div>
    </Card>
  );
}
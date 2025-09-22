import { useState } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Header } from "@/components/layout/Header";
import { SwapInterface } from "@/components/swap/SwapInterface";
import { AnalyticsOverview } from "@/components/analytics/AnalyticsOverview";
import { PortfolioOverview } from "@/components/portfolio/PortfolioOverview";
import { PoolsExplorer } from "@/components/pools/PoolsExplorer";

const queryClient = new QueryClient();

const App = () => {
  const [currentTab, setCurrentTab] = useState("swap");

  const renderContent = () => {
    switch (currentTab) {
      case "swap":
        return <SwapInterface />;
      case "analytics":
        return <AnalyticsOverview />;
      case "portfolio":
        return <PortfolioOverview />;
      case "pools":
        return <PoolsExplorer />;
      default:
        return <SwapInterface />;
    }
  };

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <div className="min-h-screen bg-background">
          <Header currentTab={currentTab} onTabChange={setCurrentTab} />
          
          <main className="container mx-auto px-4 py-8">
            <div className="animate-slide-in-up">
              {renderContent()}
            </div>
          </main>
        </div>
        
        <Toaster />
        <Sonner />
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;

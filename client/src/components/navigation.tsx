import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, University, User } from "lucide-react";
import { useState } from "react";

export default function Navigation() {
  const [searchQuery, setSearchQuery] = useState("");

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <nav className="sticky top-0 z-50 bg-card/95 backdrop-blur-lg border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-8">
            <div className="flex items-center space-x-2">
              <University className="text-accent text-2xl h-8 w-8" />
              <span className="text-xl font-bold text-accent">Campulse</span>
            </div>
            
            <div className="hidden md:flex space-x-6">
              <button 
                onClick={() => scrollToSection("discover")}
                className="text-foreground hover:text-accent transition-colors"
                data-testid="link-discover"
              >
                Discover
              </button>
              <button 
                onClick={() => scrollToSection("events")}
                className="text-foreground hover:text-accent transition-colors"
                data-testid="link-events"
              >
                Events
              </button>
              <button 
                onClick={() => scrollToSection("dashboard")}
                className="text-foreground hover:text-accent transition-colors"
                data-testid="link-dashboard"
              >
                Dashboard
              </button>
              <button 
                onClick={() => scrollToSection("leaderboard")}
                className="text-foreground hover:text-accent transition-colors"
                data-testid="link-leaderboard"
              >
                Leaderboard
              </button>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="relative hidden sm:block">
              <Input
                type="text"
                placeholder="Search clubs, events..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-64 pl-10 pr-4 py-2 bg-input border border-border text-sm"
                data-testid="input-global-search"
              />
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            </div>
            
            <Button 
              className="bg-accent text-accent-foreground hover:bg-accent/90"
              data-testid="button-join-club"
            >
              Join Club
            </Button>
            
            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
              <User className="text-primary-foreground h-4 w-4" />
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}

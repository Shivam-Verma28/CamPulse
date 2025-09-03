import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Search, University, User, LogOut, Settings } from "lucide-react";
import { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";

export default function Navigation() {
  const [searchQuery, setSearchQuery] = useState("");
  const { user, logout } = useAuth();

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleLogout = () => {
    logout();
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
            
            {user?.role === "admin" && (
              <Button 
                variant="outline"
                className="border-border text-foreground hover:bg-accent hover:text-accent-foreground"
                data-testid="button-admin-panel"
              >
                Admin Panel
              </Button>
            )}
            
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-8 w-8 rounded-full" data-testid="button-user-menu">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={user?.avatar || ""} alt={user?.name} />
                    <AvatarFallback className="bg-accent text-accent-foreground">
                      {user?.name?.charAt(0) || "U"}
                    </AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56" align="end" forceMount>
                <div className="flex items-center justify-start gap-2 p-2">
                  <div className="flex flex-col space-y-1 leading-none">
                    <p className="font-medium text-foreground" data-testid="text-user-name">
                      {user?.name}
                    </p>
                    <p className="text-xs text-muted-foreground" data-testid="text-user-email">
                      {user?.email}
                    </p>
                    <p className="text-xs text-muted-foreground" data-testid="text-user-details">
                      {user?.course} {user?.year} • {user?.branch}
                    </p>
                  </div>
                </div>
                <DropdownMenuItem data-testid="menu-item-profile">
                  <Settings className="mr-2 h-4 w-4" />
                  <span>Profile Settings</span>
                </DropdownMenuItem>
                <DropdownMenuItem onClick={handleLogout} data-testid="menu-item-logout">
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>Logout</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>
    </nav>
  );
}

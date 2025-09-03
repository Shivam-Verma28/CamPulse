import Navigation from "@/components/navigation";
import Hero from "@/components/hero";
import ClubCard from "@/components/club-card";
import EventCard from "@/components/event-card";
import Dashboard from "@/components/dashboard";
import Leaderboard from "@/components/leaderboard";
import Footer from "@/components/footer";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { useState } from "react";
import type { Club, Event } from "@shared/schema";

const categories = [
  { id: "all", label: "All Clubs", icon: "" },
  { id: "tech", label: "Tech", icon: "fas fa-code" },
  { id: "sports", label: "Sports", icon: "fas fa-running" },
  { id: "cultural", label: "Cultural", icon: "fas fa-palette" },
  { id: "music", label: "Music", icon: "fas fa-music" },
];

export default function Home() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const { data: clubs = [], isLoading: clubsLoading } = useQuery<Club[]>({
    queryKey: ["/api/clubs", activeCategory, searchQuery],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (activeCategory !== "all") params.append("category", activeCategory);
      if (searchQuery) params.append("search", searchQuery);
      
      const response = await fetch(`/api/clubs?${params}`);
      if (!response.ok) throw new Error("Failed to fetch clubs");
      return response.json();
    },
  });

  const { data: events = [], isLoading: eventsLoading } = useQuery<Event[]>({
    queryKey: ["/api/events"],
  });

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <Hero />
      
      {/* Club Discovery Section */}
      <section id="discover" className="py-16 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Discover Your Community
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Find the perfect club that matches your interests and passion
            </p>
          </div>

          {/* Search Bar */}
          <div className="max-w-md mx-auto mb-8">
            <div className="relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search clubs..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
                data-testid="input-search-clubs"
              />
            </div>
          </div>
          
          {/* Category Filters */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map((category) => (
              <Button
                key={category.id}
                variant={activeCategory === category.id ? "default" : "outline"}
                onClick={() => setActiveCategory(category.id)}
                className={`px-6 py-3 rounded-full ${
                  activeCategory === category.id
                    ? "bg-accent text-accent-foreground hover:bg-accent/90"
                    : "border-border bg-card text-foreground hover:bg-accent hover:text-accent-foreground"
                }`}
                data-testid={`button-filter-${category.id}`}
              >
                {category.icon && <i className={`${category.icon} mr-2`} />}
                {category.label}
              </Button>
            ))}
          </div>
          
          {/* Clubs Grid */}
          {clubsLoading ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="bg-card rounded-xl border border-border p-6 animate-pulse">
                  <div className="h-48 bg-muted rounded-lg mb-4"></div>
                  <div className="h-4 bg-muted rounded mb-2"></div>
                  <div className="h-4 bg-muted rounded w-3/4"></div>
                </div>
              ))}
            </div>
          ) : clubs.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {clubs.map((club) => (
                <ClubCard key={club.id} club={club} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-muted-foreground text-lg">
                {searchQuery 
                  ? `No clubs found matching "${searchQuery}"`
                  : "No clubs found in this category"
                }
              </p>
            </div>
          )}
          
          <div className="text-center mt-12">
            <Button 
              variant="outline" 
              className="border-border text-foreground hover:bg-card"
              data-testid="button-load-more-clubs"
            >
              Load More Clubs
            </Button>
          </div>
        </div>
      </section>

      {/* Events Section */}
      <section id="events" className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
                Upcoming Events
              </h2>
              <p className="text-lg text-muted-foreground">
                Don't miss out on exciting campus activities
              </p>
            </div>
            <Button 
              className="bg-accent text-accent-foreground hover:bg-accent/90"
              data-testid="button-view-all-events"
            >
              View All Events
            </Button>
          </div>
          
          {eventsLoading ? (
            <div className="grid lg:grid-cols-2 gap-8">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="bg-card rounded-xl border border-border p-6 animate-pulse">
                  <div className="h-32 bg-muted rounded-lg mb-4"></div>
                  <div className="h-4 bg-muted rounded mb-2"></div>
                  <div className="h-4 bg-muted rounded w-3/4"></div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid lg:grid-cols-2 gap-8">
              {events.map((event) => (
                <EventCard key={event.id} event={event} />
              ))}
            </div>
          )}
        </div>
      </section>

      <Dashboard />
      <Leaderboard />
      <Footer />
    </div>
  );
}

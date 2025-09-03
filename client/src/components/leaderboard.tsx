import { Card, CardContent } from "@/components/ui/card";
import { useQuery } from "@tanstack/react-query";
import { TrendingUp } from "lucide-react";
import type { Club } from "@shared/schema";

interface Stats {
  totalEvents: number;
  newMembers: number;
  activeClubs: number;
}

export default function Leaderboard() {
  const { data: clubs = [], isLoading } = useQuery<Club[]>({
    queryKey: ["/api/leaderboard"],
  });

  const { data: stats } = useQuery<Stats>({
    queryKey: ["/api/stats"],
  });

  const topThree = clubs.slice(0, 3);
  const remaining = clubs.slice(3);

  const risingStars = [
    { name: "Eco Warriors", growth: 45 },
    { name: "Gaming Guild", growth: 38 },
    { name: "Startup Incubator", growth: 32 },
  ];

  return (
    <section id="leaderboard" className="py-16 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Club Leaderboard
          </h2>
          <p className="text-lg text-muted-foreground">Most active clubs this semester</p>
        </div>
        
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            {/* Top 3 Podium */}
            {!isLoading && topThree.length >= 3 && (
              <div className="grid md:grid-cols-3 gap-6 mb-8">
                {/* 2nd Place */}
                <div className="order-1 md:order-1">
                  <Card className="bg-card border-border relative">
                    <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 w-8 h-8 rounded-full bg-muted flex items-center justify-center text-sm font-bold text-foreground">
                      2
                    </div>
                    <CardContent className="pt-6 text-center">
                      <div className="w-16 h-16 rounded-full bg-accent flex items-center justify-center mx-auto mb-4 mt-2">
                        <i className={`${topThree[1].icon} text-accent-foreground text-xl`}></i>
                      </div>
                      <h3 className="font-semibold text-foreground mb-2" data-testid="text-second-place-name">
                        {topThree[1].name}
                      </h3>
                      <p className="text-accent font-bold text-xl" data-testid="text-second-place-points">
                        {topThree[1].totalPoints.toLocaleString()} pts
                      </p>
                      <p className="text-sm text-muted-foreground" data-testid="text-second-place-members">
                        {topThree[1].memberCount} members
                      </p>
                    </CardContent>
                  </Card>
                </div>
                
                {/* 1st Place */}
                <div className="order-2 md:order-2">
                  <div className="bg-gradient-to-br from-accent to-secondary rounded-xl p-6 text-center relative transform scale-105">
                    <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 w-10 h-10 rounded-full bg-accent flex items-center justify-center text-lg font-bold text-accent-foreground">
                      1
                    </div>
                    <div className="w-20 h-20 rounded-full bg-accent-foreground/20 flex items-center justify-center mx-auto mb-4 mt-2">
                      <i className={`${topThree[0].icon} text-accent-foreground text-2xl`}></i>
                    </div>
                    <h3 className="font-semibold text-accent-foreground mb-2" data-testid="text-first-place-name">
                      {topThree[0].name}
                    </h3>
                    <p className="text-accent-foreground font-bold text-2xl" data-testid="text-first-place-points">
                      {topThree[0].totalPoints.toLocaleString()} pts
                    </p>
                    <p className="text-sm text-accent-foreground/80" data-testid="text-first-place-members">
                      {topThree[0].memberCount} members
                    </p>
                  </div>
                </div>
                
                {/* 3rd Place */}
                <div className="order-3 md:order-3">
                  <Card className="bg-card border-border relative">
                    <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 w-8 h-8 rounded-full bg-muted flex items-center justify-center text-sm font-bold text-foreground">
                      3
                    </div>
                    <CardContent className="pt-6 text-center">
                      <div className="w-16 h-16 rounded-full bg-accent flex items-center justify-center mx-auto mb-4 mt-2">
                        <i className={`${topThree[2].icon} text-accent-foreground text-xl`}></i>
                      </div>
                      <h3 className="font-semibold text-foreground mb-2" data-testid="text-third-place-name">
                        {topThree[2].name}
                      </h3>
                      <p className="text-accent font-bold text-xl" data-testid="text-third-place-points">
                        {topThree[2].totalPoints.toLocaleString()} pts
                      </p>
                      <p className="text-sm text-muted-foreground" data-testid="text-third-place-members">
                        {topThree[2].memberCount} members
                      </p>
                    </CardContent>
                  </Card>
                </div>
              </div>
            )}
            
            {/* Rest of Leaderboard */}
            <Card className="bg-card border-border overflow-hidden">
              <div className="p-6 border-b border-border">
                <h3 className="text-lg font-semibold text-foreground">Complete Rankings</h3>
              </div>
              {isLoading ? (
                <div className="divide-y divide-border">
                  {[...Array(6)].map((_, i) => (
                    <div key={i} className="flex items-center justify-between p-4 animate-pulse">
                      <div className="flex items-center space-x-4">
                        <div className="w-8 h-8 rounded-full bg-muted"></div>
                        <div className="w-10 h-10 rounded-full bg-accent"></div>
                        <div className="space-y-2">
                          <div className="h-4 bg-muted rounded w-24"></div>
                          <div className="h-3 bg-muted rounded w-16"></div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="divide-y divide-border">
                  {remaining.map((club, index) => (
                    <div key={club.id} className="flex items-center justify-between p-4">
                      <div className="flex items-center space-x-4">
                        <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center text-sm font-bold text-foreground">
                          {index + 4}
                        </div>
                        <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center">
                          <i className={`${club.icon} text-accent-foreground`}></i>
                        </div>
                        <div>
                          <h4 className="font-medium text-foreground" data-testid={`text-club-rank-name-${club.id}`}>
                            {club.name}
                          </h4>
                          <p className="text-sm text-muted-foreground" data-testid={`text-club-rank-members-${club.id}`}>
                            {club.memberCount} members
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-semibold text-foreground" data-testid={`text-club-rank-points-${club.id}`}>
                          {club.totalPoints.toLocaleString()} pts
                        </div>
                        <div className="text-sm text-green-400">+{club.weeklyGrowth} this week</div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </Card>
          </div>
          
          {/* Statistics Sidebar */}
          <div>
            <Card className="bg-card border-border mb-6">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold text-foreground mb-4">This Month's Stats</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Total Events</span>
                    <span className="font-semibold text-foreground" data-testid="text-stat-total-events">
                      {stats?.totalEvents || 142}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">New Members</span>
                    <span className="font-semibold text-foreground" data-testid="text-stat-new-members">
                      {stats?.newMembers || 89}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Active Clubs</span>
                    <span className="font-semibold text-foreground" data-testid="text-stat-active-clubs">
                      {stats?.activeClubs || 47}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-card border-border">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold text-foreground mb-4">Rising Stars</h3>
                <div className="space-y-3">
                  {risingStars.map((club, index) => (
                    <div key={index} className="flex items-center space-x-3">
                      <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center">
                        <TrendingUp className="text-white h-4 w-4" />
                      </div>
                      <div className="flex-1">
                        <div className="text-sm font-medium text-foreground" data-testid={`text-rising-star-${index}`}>
                          {club.name}
                        </div>
                        <div className="text-xs text-green-400">+{club.growth}% growth</div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}

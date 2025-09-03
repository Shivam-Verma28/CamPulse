import { Card, CardContent } from "@/components/ui/card";
import { useQuery } from "@tanstack/react-query";
import { Users, Calendar, Trophy } from "lucide-react";
import type { UserClubMembership, Club } from "@shared/schema";

interface UserMembership extends UserClubMembership {
  club: Club;
}

export default function Dashboard() {
  const { data: memberships = [], isLoading } = useQuery<UserMembership[]>({
    queryKey: ["/api/users", "user1", "memberships"],
  });

  const upcomingEvents = [
    { title: "Code Warriors Meeting", time: "Tomorrow, 5 PM" },
    { title: "Photography Workshop", time: "Dec 16, 2 PM" },
  ];

  return (
    <section id="dashboard" className="py-16 bg-muted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <h2 className="text-3xl font-bold text-foreground mb-8">Your Dashboard</h2>
            
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <Card className="bg-card border-border">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="w-12 h-12 rounded-xl bg-accent flex items-center justify-center">
                      <Users className="text-accent-foreground h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">Clubs Joined</h3>
                      <p className="text-2xl font-bold text-accent" data-testid="text-clubs-joined">
                        {memberships.length}
                      </p>
                    </div>
                  </div>
                  <div className="text-sm text-muted-foreground">
                    <span className="text-green-400">+2</span> this semester
                  </div>
                </CardContent>
              </Card>
              
              <Card className="bg-card border-border">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="w-12 h-12 rounded-xl bg-accent flex items-center justify-center">
                      <Calendar className="text-accent-foreground h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">Events Attended</h3>
                      <p className="text-2xl font-bold text-accent" data-testid="text-events-attended">
                        12
                      </p>
                    </div>
                  </div>
                  <div className="text-sm text-muted-foreground">
                    <span className="text-green-400">+4</span> this month
                  </div>
                </CardContent>
              </Card>
            </div>
            
            <Card className="bg-card border-border">
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold text-foreground mb-6">Your Clubs</h3>
                {isLoading ? (
                  <div className="space-y-4">
                    {[...Array(3)].map((_, i) => (
                      <div key={i} className="flex items-center justify-between p-4 bg-muted rounded-lg animate-pulse">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 rounded-full bg-accent"></div>
                          <div className="space-y-2">
                            <div className="h-4 bg-accent rounded w-24"></div>
                            <div className="h-3 bg-muted-foreground rounded w-16"></div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : memberships.length > 0 ? (
                  <div className="space-y-4">
                    {memberships.map((membership) => (
                      <div key={membership.id} className="flex items-center justify-between p-4 bg-muted rounded-lg">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center">
                            <i className={`${membership.club.icon} text-accent-foreground text-sm`}></i>
                          </div>
                          <div>
                            <h4 className="font-medium text-foreground" data-testid={`text-membership-club-${membership.id}`}>
                              {membership.club.name}
                            </h4>
                            <p className="text-sm text-muted-foreground" data-testid={`text-membership-role-${membership.id}`}>
                              {membership.role}
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-sm font-medium text-foreground" data-testid={`text-membership-points-${membership.id}`}>
                            {membership.points} pts
                          </div>
                          <div className="text-xs text-muted-foreground">Rank #12</div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <p className="text-muted-foreground">You haven't joined any clubs yet.</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
          
          <div>
            <h3 className="text-xl font-semibold text-foreground mb-6">Participation Progress</h3>
            
            <Card className="bg-card border-border mb-6">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm font-medium text-foreground">Monthly Goal</span>
                  <span className="text-sm text-muted-foreground" data-testid="text-monthly-progress">
                    8/10 events
                  </span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div className="progress-bar h-2 rounded-full" style={{ width: "80%" }}></div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-card border-border mb-6">
              <CardContent className="p-6">
                <h4 className="font-medium text-foreground mb-4">Upcoming for You</h4>
                <div className="space-y-3">
                  {upcomingEvents.map((event, index) => (
                    <div key={index} className="flex items-center space-x-3 p-3 bg-muted rounded-lg">
                      <div className="w-2 h-2 rounded-full bg-accent"></div>
                      <div className="flex-1">
                        <div className="text-sm font-medium text-foreground" data-testid={`text-upcoming-event-${index}`}>
                          {event.title}
                        </div>
                        <div className="text-xs text-muted-foreground" data-testid={`text-upcoming-time-${index}`}>
                          {event.time}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-card border-border">
              <CardContent className="p-6">
                <h4 className="font-medium text-foreground mb-4">Achievement Badges</h4>
                <div className="grid grid-cols-3 gap-3">
                  <div className="text-center p-2">
                    <div className="w-12 h-12 rounded-full bg-accent flex items-center justify-center mx-auto mb-2">
                      <Trophy className="text-accent-foreground h-6 w-6" />
                    </div>
                    <div className="text-xs text-muted-foreground">Early Bird</div>
                  </div>
                  <div className="text-center p-2">
                    <div className="w-12 h-12 rounded-full bg-accent flex items-center justify-center mx-auto mb-2">
                      <Trophy className="text-accent-foreground h-6 w-6" />
                    </div>
                    <div className="text-xs text-muted-foreground">Participant</div>
                  </div>
                  <div className="text-center p-2">
                    <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center mx-auto mb-2">
                      <Users className="text-muted-foreground h-6 w-6" />
                    </div>
                    <div className="text-xs text-muted-foreground">Social</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}

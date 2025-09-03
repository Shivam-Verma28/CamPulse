import { Button } from "@/components/ui/button";
import { useQuery } from "@tanstack/react-query";
import { Rocket, Calendar } from "lucide-react";

interface Stats {
  totalClubs: number;
  totalStudents: number;
  monthlyEvents: number;
}

export default function Hero() {
  const { data: stats } = useQuery<Stats>({
    queryKey: ["/api/stats"],
  });

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section className="hero-gradient py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-4xl lg:text-6xl font-bold text-primary-foreground mb-6">
              Connect. Engage. <span className="text-accent-foreground">Thrive.</span>
            </h1>
            <p className="text-xl text-primary-foreground/90 mb-8 leading-relaxed">
              Discover amazing clubs, join exciting events, and build lasting connections at your campus. 
              Your university experience starts here.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <Button 
                onClick={() => scrollToSection("discover")}
                className="bg-accent text-accent-foreground px-8 py-4 text-lg font-semibold hover:bg-accent/90"
                data-testid="button-explore-clubs"
              >
                <Rocket className="mr-2 h-5 w-5" />
                Explore Clubs
              </Button>
              <Button 
                onClick={() => scrollToSection("events")}
                variant="outline"
                className="border-2 border-primary-foreground text-primary-foreground px-8 py-4 text-lg font-semibold hover:bg-primary-foreground hover:text-primary"
                data-testid="button-browse-events"
              >
                <Calendar className="mr-2 h-5 w-5" />
                Browse Events
              </Button>
            </div>
            
            <div className="grid grid-cols-3 gap-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-accent-foreground" data-testid="text-total-clubs">
                  {stats?.totalClubs || 150}+
                </div>
                <div className="text-primary-foreground/80">Active Clubs</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-accent-foreground" data-testid="text-total-students">
                  {stats?.totalStudents || 5000}+
                </div>
                <div className="text-primary-foreground/80">Students</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-accent-foreground" data-testid="text-monthly-events">
                  {stats?.monthlyEvents || 300}+
                </div>
                <div className="text-primary-foreground/80">Events/Month</div>
              </div>
            </div>
          </div>
          
          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
              alt="Students participating in campus club activities" 
              className="rounded-2xl shadow-2xl w-full h-auto"
            />
            
            <div className="absolute -bottom-6 -left-6 bg-card p-6 rounded-xl shadow-lg border border-border">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 rounded-full bg-accent flex items-center justify-center">
                  <i className="fas fa-trophy text-accent-foreground"></i>
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">This Week</div>
                  <div className="font-semibold text-foreground" data-testid="text-new-joiners">
                    25 New Joiners
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

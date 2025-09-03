import { University } from "lucide-react";

export default function Footer() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <footer className="bg-card border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <University className="text-accent h-8 w-8" />
              <span className="text-xl font-bold text-accent">Campulse</span>
            </div>
            <p className="text-muted-foreground mb-6 max-w-md">
              Connecting students through clubs and events. Build your network, develop skills, and create lasting memories at your university.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-muted-foreground hover:text-accent transition-colors" data-testid="link-facebook">
                <i className="fab fa-facebook text-xl"></i>
              </a>
              <a href="#" className="text-muted-foreground hover:text-accent transition-colors" data-testid="link-twitter">
                <i className="fab fa-twitter text-xl"></i>
              </a>
              <a href="#" className="text-muted-foreground hover:text-accent transition-colors" data-testid="link-instagram">
                <i className="fab fa-instagram text-xl"></i>
              </a>
              <a href="#" className="text-muted-foreground hover:text-accent transition-colors" data-testid="link-linkedin">
                <i className="fab fa-linkedin text-xl"></i>
              </a>
            </div>
          </div>
          
          <div>
            <h3 className="font-semibold text-foreground mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <button 
                  onClick={() => scrollToSection("discover")}
                  className="text-muted-foreground hover:text-accent transition-colors"
                  data-testid="link-footer-discover"
                >
                  Discover Clubs
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection("events")}
                  className="text-muted-foreground hover:text-accent transition-colors"
                  data-testid="link-footer-events"
                >
                  Browse Events
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection("dashboard")}
                  className="text-muted-foreground hover:text-accent transition-colors"
                  data-testid="link-footer-dashboard"
                >
                  Student Dashboard
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection("leaderboard")}
                  className="text-muted-foreground hover:text-accent transition-colors"
                  data-testid="link-footer-leaderboard"
                >
                  Leaderboard
                </button>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold text-foreground mb-4">Support</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-muted-foreground hover:text-accent transition-colors" data-testid="link-help">
                  Help Center
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-accent transition-colors" data-testid="link-contact">
                  Contact Us
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-accent transition-colors" data-testid="link-terms">
                  Terms of Service
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-accent transition-colors" data-testid="link-privacy">
                  Privacy Policy
                </a>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-border mt-8 pt-8 text-center">
          <p className="text-muted-foreground">
            © 2024 Campulse. Made with ❤️ for students everywhere.
          </p>
        </div>
      </div>
    </footer>
  );
}

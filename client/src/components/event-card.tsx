import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { Clock, MapPin } from "lucide-react";
import type { Event } from "@shared/schema";

interface EventCardProps {
  event: Event;
}

export default function EventCard({ event }: EventCardProps) {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const registerMutation = useMutation({
    mutationFn: async () => {
      const response = await fetch("/api/registrations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: "user1", // In a real app, this would come from auth context
          eventId: event.id,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to register for event");
      }

      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Success!",
        description: `You've registered for ${event.title}`,
      });
      
      // Invalidate related queries
      queryClient.invalidateQueries({ queryKey: ["/api/events"] });
      queryClient.invalidateQueries({ queryKey: ["/api/users", "user1", "registrations"] });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to register for event. Please try again.",
        variant: "destructive",
      });
    },
  });

  return (
    <Card className="card-hover bg-card border-border overflow-hidden">
      <div className="md:flex">
        <div className="md:w-1/3">
          <img 
            src={event.imageUrl} 
            alt={`${event.title} event`} 
            className="w-full h-48 md:h-full object-cover"
          />
        </div>
        
        <CardContent className="p-6 md:w-2/3">
          <div className="flex items-center space-x-2 mb-3">
            <span className="bg-accent text-accent-foreground px-2 py-1 rounded-full text-xs font-medium">
              {event.category}
            </span>
            <span className="text-muted-foreground text-sm" data-testid={`text-event-date-${event.id}`}>
              {event.date}
            </span>
          </div>
          
          <h3 className="text-xl font-semibold text-foreground mb-2" data-testid={`text-event-title-${event.id}`}>
            {event.title}
          </h3>
          
          <p className="text-muted-foreground mb-4" data-testid={`text-event-description-${event.id}`}>
            {event.description}
          </p>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4 text-sm text-muted-foreground">
              <div className="flex items-center space-x-1">
                <Clock className="h-4 w-4" />
                <span data-testid={`text-event-time-${event.id}`}>{event.time}</span>
              </div>
              <div className="flex items-center space-x-1">
                <MapPin className="h-4 w-4" />
                <span data-testid={`text-event-location-${event.id}`}>{event.location}</span>
              </div>
            </div>
            
            <Button 
              onClick={() => registerMutation.mutate()}
              disabled={registerMutation.isPending}
              className="bg-accent text-accent-foreground hover:bg-accent/90"
              data-testid={`button-register-event-${event.id}`}
            >
              {registerMutation.isPending ? "Registering..." : "Register"}
            </Button>
          </div>
        </CardContent>
      </div>
    </Card>
  );
}

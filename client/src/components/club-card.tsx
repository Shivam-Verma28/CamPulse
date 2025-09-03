import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import type { Club } from "@shared/schema";

interface ClubCardProps {
  club: Club;
}

export default function ClubCard({ club }: ClubCardProps) {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const joinClubMutation = useMutation({
    mutationFn: async () => {
      const response = await fetch("/api/memberships", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: "user1", // In a real app, this would come from auth context
          clubId: club.id,
          role: "member"
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to join club");
      }

      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Success!",
        description: `You've joined ${club.name}`,
      });
      
      // Invalidate related queries
      queryClient.invalidateQueries({ queryKey: ["/api/clubs"] });
      queryClient.invalidateQueries({ queryKey: ["/api/users", "user1", "memberships"] });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to join club. Please try again.",
        variant: "destructive",
      });
    },
  });

  return (
    <Card className="card-hover bg-card border-border overflow-hidden">
      <div className="relative">
        <img 
          src={club.imageUrl} 
          alt={`${club.name} activities`} 
          className="w-full h-48 object-cover"
        />
        <div className="absolute top-3 right-3 bg-accent text-accent-foreground px-2 py-1 rounded-full text-xs font-medium">
          {club.category}
        </div>
      </div>
      
      <CardContent className="p-6">
        <div className="flex items-center space-x-3 mb-3">
          <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center">
            <i className={`${club.icon} text-accent-foreground`}></i>
          </div>
          <div>
            <h3 className="font-semibold text-foreground" data-testid={`text-club-name-${club.id}`}>
              {club.name}
            </h3>
            <p className="text-sm text-muted-foreground" data-testid={`text-club-members-${club.id}`}>
              {club.memberCount} members
            </p>
          </div>
        </div>
        
        <p className="text-muted-foreground mb-4" data-testid={`text-club-description-${club.id}`}>
          {club.description}
        </p>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-1">
            <div className="flex -space-x-2">
              <div className="w-6 h-6 rounded-full bg-primary border-2 border-card"></div>
              <div className="w-6 h-6 rounded-full bg-secondary border-2 border-card"></div>
              <div className="w-6 h-6 rounded-full bg-accent border-2 border-card"></div>
            </div>
            <span className="text-xs text-muted-foreground ml-2">
              +{Math.max(0, club.memberCount - 3)} more
            </span>
          </div>
          
          <Button 
            onClick={() => joinClubMutation.mutate()}
            disabled={joinClubMutation.isPending}
            className="bg-accent text-accent-foreground hover:bg-accent/90"
            data-testid={`button-join-club-${club.id}`}
          >
            {joinClubMutation.isPending ? "Joining..." : "Join Club"}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

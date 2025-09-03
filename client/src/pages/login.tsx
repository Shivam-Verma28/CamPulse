import { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { University, Mail } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function Login() {
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();
  const { toast } = useToast();

  const handleGoogleLogin = async () => {
    setIsLoading(true);
    try {
      // Initialize Google OAuth (in a real app, you'd use Google's SDK)
      // For now, we'll simulate the Google login flow
      
      // This would normally open Google's OAuth popup
      const googleToken = await simulateGoogleAuth();
      
      if (googleToken) {
        await login(googleToken);
        toast({
          title: "Success!",
          description: "You've been logged in successfully.",
        });
      }
    } catch (error) {
      toast({
        title: "Login Failed",
        description: "Please try again later.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  // Simulated Google auth flow for demo purposes
  const simulateGoogleAuth = (): Promise<string> => {
    return new Promise((resolve) => {
      // In a real app, this would be handled by Google's OAuth SDK
      setTimeout(() => {
        resolve("mock-google-token-12345");
      }, 1000);
    });
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <University className="text-accent h-12 w-12" />
            <span className="text-3xl font-bold text-accent">Campulse</span>
          </div>
          <h1 className="text-2xl font-bold text-foreground mb-2">
            Welcome to Campus Life
          </h1>
          <p className="text-muted-foreground">
            Sign in with your college email to get started
          </p>
        </div>

        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-center text-foreground">
              Student Login
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button
              onClick={handleGoogleLogin}
              disabled={isLoading}
              className="w-full bg-white text-gray-900 border border-gray-300 hover:bg-gray-50"
              data-testid="button-google-login"
            >
              <Mail className="mr-2 h-4 w-4" />
              {isLoading ? "Signing in..." : "Continue with Google"}
            </Button>

            <div className="text-center text-sm text-muted-foreground">
              <p>Only college email addresses are allowed</p>
              <p className="mt-2">
                Don't have access?{" "}
                <a
                  href="#"
                  className="text-accent hover:underline"
                  data-testid="link-contact-admin"
                >
                  Contact your admin
                </a>
              </p>
            </div>
          </CardContent>
        </Card>

        <div className="mt-8 text-center text-sm text-muted-foreground">
          <p>By signing in, you agree to our Terms of Service and Privacy Policy</p>
        </div>
      </div>
    </div>
  );
}
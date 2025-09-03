import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertClubSchema, insertEventSchema, insertUserClubMembershipSchema, insertUserEventRegistrationSchema, insertUserSchema } from "@shared/schema";
import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "your-secret-key";

// Mock Google token verification (in real app, use Google's SDK)
const verifyGoogleToken = async (token: string) => {
  // Simulate Google OAuth verification
  if (token === "mock-google-token-12345") {
    return {
      sub: "google-user-123",
      email: "student@university.edu",
      name: "John Doe",
      picture: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
    };
  }
  throw new Error("Invalid token");
};

// Auth middleware
const authenticateToken = async (req: any, res: any, next: any) => {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1];

  if (!token) {
    return res.status(401).json({ message: "Access token required" });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET) as any;
    const user = await storage.getUser(decoded.userId);
    if (!user) {
      return res.status(401).json({ message: "User not found" });
    }
    req.user = user;
    next();
  } catch (error) {
    return res.status(403).json({ message: "Invalid token" });
  }
};

export async function registerRoutes(app: Express): Promise<Server> {
  // Authentication routes
  app.post("/api/auth/google", async (req, res) => {
    try {
      const { token } = req.body;
      const googleUser = await verifyGoogleToken(token);
      
      // Check if user exists
      let user = await storage.getUserByEmail(googleUser.email);
      
      if (!user) {
        // Create new user
        user = await storage.createUser({
          email: googleUser.email,
          name: googleUser.name,
          avatar: googleUser.picture,
          role: "student",
          isProfileComplete: false,
        });
      }
      
      // Generate JWT token
      const authToken = jwt.sign(
        { userId: user.id, email: user.email },
        JWT_SECRET,
        { expiresIn: "7d" }
      );
      
      res.json({ user, token: authToken });
    } catch (error) {
      res.status(400).json({ message: "Authentication failed" });
    }
  });

  app.get("/api/auth/me", authenticateToken, async (req: any, res) => {
    res.json(req.user);
  });

  app.patch("/api/auth/profile", authenticateToken, async (req: any, res) => {
    try {
      const updatedUser = await storage.updateUser(req.user.id, req.body);
      res.json(updatedUser);
    } catch (error) {
      res.status(400).json({ message: "Profile update failed" });
    }
  });

  // Club routes
  app.get("/api/clubs", async (req, res) => {
    try {
      const { category, search } = req.query;
      
      let clubs;
      if (search) {
        clubs = await storage.searchClubs(search as string);
      } else if (category && category !== "all") {
        clubs = await storage.getClubsByCategory(category as string);
      } else {
        clubs = await storage.getClubs();
      }
      
      res.json(clubs);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch clubs" });
    }
  });

  app.get("/api/clubs/:id", async (req, res) => {
    try {
      const club = await storage.getClub(req.params.id);
      if (!club) {
        return res.status(404).json({ message: "Club not found" });
      }
      res.json(club);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch club" });
    }
  });

  app.post("/api/clubs", async (req, res) => {
    try {
      const validatedData = insertClubSchema.parse(req.body);
      const club = await storage.createClub(validatedData);
      res.status(201).json(club);
    } catch (error) {
      res.status(400).json({ message: "Invalid club data" });
    }
  });

  // Event routes
  app.get("/api/events", async (req, res) => {
    try {
      const { clubId } = req.query;
      
      let events;
      if (clubId) {
        events = await storage.getEventsByClub(clubId as string);
      } else {
        events = await storage.getEvents();
      }
      
      res.json(events);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch events" });
    }
  });

  app.get("/api/events/:id", async (req, res) => {
    try {
      const event = await storage.getEvent(req.params.id);
      if (!event) {
        return res.status(404).json({ message: "Event not found" });
      }
      res.json(event);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch event" });
    }
  });

  app.post("/api/events", async (req, res) => {
    try {
      const validatedData = insertEventSchema.parse(req.body);
      const event = await storage.createEvent(validatedData);
      res.status(201).json(event);
    } catch (error) {
      res.status(400).json({ message: "Invalid event data" });
    }
  });

  // Membership routes
  app.post("/api/memberships", async (req, res) => {
    try {
      const validatedData = insertUserClubMembershipSchema.parse(req.body);
      const membership = await storage.joinClub(validatedData);
      res.status(201).json(membership);
    } catch (error) {
      res.status(400).json({ message: "Failed to join club" });
    }
  });

  app.get("/api/users/:userId/memberships", async (req, res) => {
    try {
      const memberships = await storage.getUserClubMemberships(req.params.userId);
      res.json(memberships);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch user memberships" });
    }
  });

  // Event registration routes
  app.post("/api/registrations", async (req, res) => {
    try {
      const validatedData = insertUserEventRegistrationSchema.parse(req.body);
      const registration = await storage.registerForEvent(validatedData);
      res.status(201).json(registration);
    } catch (error) {
      res.status(400).json({ message: "Failed to register for event" });
    }
  });

  app.get("/api/users/:userId/registrations", async (req, res) => {
    try {
      const registrations = await storage.getUserEventRegistrations(req.params.userId);
      res.json(registrations);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch user registrations" });
    }
  });

  // Stats and leaderboard routes
  app.get("/api/leaderboard", async (req, res) => {
    try {
      const leaderboard = await storage.getClubLeaderboard();
      res.json(leaderboard);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch leaderboard" });
    }
  });

  app.get("/api/stats", async (req, res) => {
    try {
      const stats = await storage.getStats();
      res.json(stats);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch stats" });
    }
  });

  // User routes
  app.get("/api/users/:id", async (req, res) => {
    try {
      const user = await storage.getUser(req.params.id);
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }
      res.json(user);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}

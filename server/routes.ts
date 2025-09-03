import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertClubSchema, insertEventSchema, insertUserClubMembershipSchema, insertUserEventRegistrationSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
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

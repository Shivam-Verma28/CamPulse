import { type User, type InsertUser, type Club, type InsertClub, type Event, type InsertEvent, type UserClubMembership, type InsertUserClubMembership, type UserEventRegistration, type InsertUserEventRegistration } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // User methods
  getUser(id: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUser(id: string, user: Partial<User>): Promise<User>;
  
  // Club methods
  getClubs(): Promise<Club[]>;
  getClubsByCategory(category: string): Promise<Club[]>;
  getClub(id: string): Promise<Club | undefined>;
  createClub(club: InsertClub): Promise<Club>;
  searchClubs(query: string): Promise<Club[]>;
  
  // Event methods
  getEvents(): Promise<Event[]>;
  getEvent(id: string): Promise<Event | undefined>;
  createEvent(event: InsertEvent): Promise<Event>;
  getEventsByClub(clubId: string): Promise<Event[]>;
  
  // Membership methods
  joinClub(membership: InsertUserClubMembership): Promise<UserClubMembership>;
  getUserClubMemberships(userId: string): Promise<(UserClubMembership & { club: Club })[]>;
  getClubMemberships(clubId: string): Promise<(UserClubMembership & { user: User })[]>;
  
  // Event registration methods
  registerForEvent(registration: InsertUserEventRegistration): Promise<UserEventRegistration>;
  getUserEventRegistrations(userId: string): Promise<(UserEventRegistration & { event: Event })[]>;
  
  // Stats methods
  getClubLeaderboard(): Promise<Club[]>;
  getStats(): Promise<{
    totalClubs: number;
    totalStudents: number;
    monthlyEvents: number;
    totalEvents: number;
    newMembers: number;
    activeClubs: number;
  }>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private clubs: Map<string, Club>;
  private events: Map<string, Event>;
  private userClubMemberships: Map<string, UserClubMembership>;
  private userEventRegistrations: Map<string, UserEventRegistration>;

  constructor() {
    this.users = new Map();
    this.clubs = new Map();
    this.events = new Map();
    this.userClubMemberships = new Map();
    this.userEventRegistrations = new Map();
    
    // Initialize with sample data
    this.initializeData();
  }

  private initializeData() {
    // Sample clubs
    const sampleClubs: Club[] = [
      {
        id: "1",
        name: "Code Warriors",
        description: "Competitive programming and software development community",
        category: "Tech",
        icon: "fas fa-code",
        imageUrl: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=200",
        presidentId: null,
        memberCount: 234,
        totalPoints: 9780,
        weeklyGrowth: 120,
        isActive: true,
        createdAt: new Date(),
      },
      {
        id: "2",
        name: "Campus Ballers",
        description: "Basketball enthusiasts competing in intramural leagues",
        category: "Sports",
        icon: "fas fa-basketball-ball",
        imageUrl: "https://images.unsplash.com/photo-1546519638-68e109498ffc?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=200",
        presidentId: null,
        memberCount: 156,
        totalPoints: 8450,
        weeklyGrowth: 85,
        isActive: true,
        createdAt: new Date(),
      },
      {
        id: "3",
        name: "Cultural Fusion",
        description: "Celebrating diversity through art, dance, and cultural events",
        category: "Cultural",
        icon: "fas fa-masks-theater",
        imageUrl: "https://images.unsplash.com/photo-1504609813442-a8924e83f76e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=200",
        presidentId: null,
        memberCount: 189,
        totalPoints: 7920,
        weeklyGrowth: 92,
        isActive: true,
        createdAt: new Date(),
      },
      {
        id: "4",
        name: "Harmony Makers",
        description: "Musicians creating beautiful melodies and performing together",
        category: "Music",
        icon: "fas fa-guitar",
        imageUrl: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=200",
        presidentId: null,
        memberCount: 127,
        totalPoints: 6540,
        weeklyGrowth: 120,
        isActive: true,
        createdAt: new Date(),
      },
      {
        id: "5",
        name: "Lens & Light",
        description: "Photography enthusiasts capturing campus life and beyond",
        category: "Arts",
        icon: "fas fa-camera",
        imageUrl: "https://pixabay.com/get/gf2d425005ebf3890f514c5bbf05cb2a561c2a6652ee6106a10472afbfb3ac3440eb9a82bc7703b0fd15204fc924ec280_1280.jpg",
        presidentId: null,
        memberCount: 98,
        totalPoints: 5890,
        weeklyGrowth: 85,
        isActive: true,
        createdAt: new Date(),
      },
      {
        id: "6",
        name: "Debate Society",
        description: "Intellectual discussions and competitive debate tournaments",
        category: "Academic",
        icon: "fas fa-comments",
        imageUrl: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=200",
        presidentId: null,
        memberCount: 76,
        totalPoints: 5240,
        weeklyGrowth: 92,
        isActive: true,
        createdAt: new Date(),
      },
    ];

    // Sample events
    const sampleEvents: Event[] = [
      {
        id: "1",
        clubId: "1",
        title: "Campus Hack 2024",
        description: "48-hour coding marathon with $10,000 in prizes. Build innovative solutions for real-world problems.",
        category: "Hackathon",
        imageUrl: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200",
        date: "Dec 15, 2024",
        time: "9:00 AM",
        location: "Tech Hub",
        registrationCount: 180,
        isActive: true,
        createdAt: new Date(),
      },
      {
        id: "2",
        clubId: "3",
        title: "International Night",
        description: "Celebrate diversity with food, music, and performances from around the world. Join us for an unforgettable evening.",
        category: "Festival",
        imageUrl: "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200",
        date: "Dec 20, 2024",
        time: "6:00 PM",
        location: "Main Hall",
        registrationCount: 250,
        isActive: true,
        createdAt: new Date(),
      },
      {
        id: "3",
        clubId: "2",
        title: "Inter-Club Basketball Championship",
        description: "Annual tournament featuring the best basketball clubs on campus. Come cheer for your favorite team!",
        category: "Tournament",
        imageUrl: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200",
        date: "Dec 18, 2024",
        time: "2:00 PM",
        location: "Sports Center",
        registrationCount: 120,
        isActive: true,
        createdAt: new Date(),
      },
      {
        id: "4",
        clubId: "4",
        title: "Winter Concert Series",
        description: "Featuring talented student musicians and bands. An evening of amazing performances and good vibes.",
        category: "Concert",
        imageUrl: "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200",
        date: "Dec 22, 2024",
        time: "7:30 PM",
        location: "Auditorium",
        registrationCount: 300,
        isActive: true,
        createdAt: new Date(),
      },
    ];

    // Sample user
    const sampleUser: User = {
      id: "user1",
      email: "john@university.edu",
      name: "John Doe",
      avatar: null,
      branch: "Computer Science Engineering",
      course: "BTech",
      year: 3,
      rollNumber: "21CS001",
      phoneNumber: "+91 9876543210",
      role: "student",
      isProfileComplete: true,
      eventsAttended: 12,
      clubsJoined: 5,
      totalPoints: 475,
      createdAt: new Date(),
    };

    // Initialize data
    sampleClubs.forEach(club => this.clubs.set(club.id, club));
    sampleEvents.forEach(event => this.events.set(event.id, event));
    this.users.set(sampleUser.id, sampleUser);

    // Sample memberships
    const sampleMemberships: UserClubMembership[] = [
      {
        id: "1",
        userId: "user1",
        clubId: "1",
        role: "Active Member",
        points: 250,
        joinedAt: new Date(),
      },
      {
        id: "2",
        userId: "user1",
        clubId: "5",
        role: "Core Member",
        points: 180,
        joinedAt: new Date(),
      },
      {
        id: "3",
        userId: "user1",
        clubId: "4",
        role: "New Member",
        points: 45,
        joinedAt: new Date(),
      },
    ];

    sampleMemberships.forEach(membership => this.userClubMemberships.set(membership.id, membership));
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.email === email);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { 
      ...insertUser,
      avatar: insertUser.avatar || null,
      branch: insertUser.branch || null,
      course: insertUser.course || null,
      year: insertUser.year || null,
      rollNumber: insertUser.rollNumber || null,
      phoneNumber: insertUser.phoneNumber || null,
      role: insertUser.role || "student",
      isProfileComplete: insertUser.isProfileComplete || false,
      id, 
      eventsAttended: 0,
      clubsJoined: 0,
      totalPoints: 0,
      createdAt: new Date() 
    };
    this.users.set(id, user);
    return user;
  }

  async updateUser(id: string, updates: Partial<User>): Promise<User> {
    const existingUser = this.users.get(id);
    if (!existingUser) {
      throw new Error("User not found");
    }
    
    const updatedUser: User = { ...existingUser, ...updates };
    this.users.set(id, updatedUser);
    return updatedUser;
  }

  async getClubs(): Promise<Club[]> {
    return Array.from(this.clubs.values()).filter(club => club.isActive);
  }

  async getClubsByCategory(category: string): Promise<Club[]> {
    return Array.from(this.clubs.values()).filter(club => 
      club.isActive && club.category.toLowerCase() === category.toLowerCase()
    );
  }

  async getClub(id: string): Promise<Club | undefined> {
    return this.clubs.get(id);
  }

  async createClub(insertClub: InsertClub): Promise<Club> {
    const id = randomUUID();
    const club: Club = { 
      ...insertClub,
      presidentId: insertClub.presidentId || null,
      isActive: insertClub.isActive ?? true,
      id, 
      memberCount: 0,
      totalPoints: 0,
      weeklyGrowth: 0,
      createdAt: new Date() 
    };
    this.clubs.set(id, club);
    return club;
  }

  async searchClubs(query: string): Promise<Club[]> {
    const lowercaseQuery = query.toLowerCase();
    return Array.from(this.clubs.values()).filter(club =>
      club.isActive && (
        club.name.toLowerCase().includes(lowercaseQuery) ||
        club.description.toLowerCase().includes(lowercaseQuery) ||
        club.category.toLowerCase().includes(lowercaseQuery)
      )
    );
  }

  async getEvents(): Promise<Event[]> {
    return Array.from(this.events.values()).filter(event => event.isActive);
  }

  async getEvent(id: string): Promise<Event | undefined> {
    return this.events.get(id);
  }

  async createEvent(insertEvent: InsertEvent): Promise<Event> {
    const id = randomUUID();
    const event: Event = { 
      ...insertEvent,
      isActive: insertEvent.isActive ?? true,
      id, 
      registrationCount: 0,
      createdAt: new Date() 
    };
    this.events.set(id, event);
    return event;
  }

  async getEventsByClub(clubId: string): Promise<Event[]> {
    return Array.from(this.events.values()).filter(event => 
      event.isActive && event.clubId === clubId
    );
  }

  async joinClub(insertMembership: InsertUserClubMembership): Promise<UserClubMembership> {
    const id = randomUUID();
    const membership: UserClubMembership = { 
      ...insertMembership,
      role: insertMembership.role || "member",
      id, 
      points: 0,
      joinedAt: new Date() 
    };
    this.userClubMemberships.set(id, membership);
    
    // Update club member count
    const club = this.clubs.get(insertMembership.clubId);
    if (club) {
      club.memberCount++;
      this.clubs.set(club.id, club);
    }
    
    return membership;
  }

  async getUserClubMemberships(userId: string): Promise<(UserClubMembership & { club: Club })[]> {
    const memberships = Array.from(this.userClubMemberships.values()).filter(
      membership => membership.userId === userId
    );
    
    return memberships.map(membership => {
      const club = this.clubs.get(membership.clubId)!;
      return { ...membership, club };
    });
  }

  async getClubMemberships(clubId: string): Promise<(UserClubMembership & { user: User })[]> {
    const memberships = Array.from(this.userClubMemberships.values()).filter(
      membership => membership.clubId === clubId
    );
    
    return memberships.map(membership => {
      const user = this.users.get(membership.userId)!;
      return { ...membership, user };
    });
  }

  async registerForEvent(insertRegistration: InsertUserEventRegistration): Promise<UserEventRegistration> {
    const id = randomUUID();
    const registration: UserEventRegistration = { 
      ...insertRegistration, 
      id, 
      registeredAt: new Date() 
    };
    this.userEventRegistrations.set(id, registration);
    
    // Update event registration count
    const event = this.events.get(insertRegistration.eventId);
    if (event) {
      event.registrationCount++;
      this.events.set(event.id, event);
    }
    
    return registration;
  }

  async getUserEventRegistrations(userId: string): Promise<(UserEventRegistration & { event: Event })[]> {
    const registrations = Array.from(this.userEventRegistrations.values()).filter(
      registration => registration.userId === userId
    );
    
    return registrations.map(registration => {
      const event = this.events.get(registration.eventId)!;
      return { ...registration, event };
    });
  }

  async getClubLeaderboard(): Promise<Club[]> {
    return Array.from(this.clubs.values())
      .filter(club => club.isActive)
      .sort((a, b) => b.totalPoints - a.totalPoints);
  }

  async getStats(): Promise<{
    totalClubs: number;
    totalStudents: number;
    monthlyEvents: number;
    totalEvents: number;
    newMembers: number;
    activeClubs: number;
  }> {
    const clubs = Array.from(this.clubs.values()).filter(club => club.isActive);
    const events = Array.from(this.events.values()).filter(event => event.isActive);
    const users = Array.from(this.users.values());
    
    return {
      totalClubs: clubs.length,
      totalStudents: users.length,
      monthlyEvents: events.length,
      totalEvents: events.length,
      newMembers: 89,
      activeClubs: clubs.filter(club => club.weeklyGrowth > 0).length,
    };
  }
}

export const storage = new MemStorage();

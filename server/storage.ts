import { type User, type InsertUser, type Club, type InsertClub, type Event, type InsertEvent, type UserClubMembership, type InsertUserClubMembership, type UserEventRegistration, type InsertUserEventRegistration } from "@shared/schema";
import { Db, Collection, ObjectId } from 'mongodb';
import { connectToMongoDB, toString } from './db';

// MongoDB document type with ObjectId
type MongoDoc<T extends { id: string }> = Omit<T, 'id'> & { _id: ObjectId };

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

export class MongoStorage implements IStorage {
  private db: Db | null = null;
  private users: Collection<MongoDoc<User>> | null = null;
  private clubs: Collection<MongoDoc<Club>> | null = null;
  private events: Collection<MongoDoc<Event>> | null = null;
  private userClubMemberships: Collection<MongoDoc<UserClubMembership>> | null = null;
  private userEventRegistrations: Collection<MongoDoc<UserEventRegistration>> | null = null;

  constructor() {
    this.initializeConnection();
  }

  private async initializeConnection() {
    try {
      this.db = await connectToMongoDB();
      this.users = this.db.collection<MongoDoc<User>>('users');
      this.clubs = this.db.collection<MongoDoc<Club>>('clubs');
      this.events = this.db.collection<MongoDoc<Event>>('events');
      this.userClubMemberships = this.db.collection<MongoDoc<UserClubMembership>>('userClubMemberships');
      this.userEventRegistrations = this.db.collection<MongoDoc<UserEventRegistration>>('userEventRegistrations');
      
      // Initialize with sample data if collections are empty
      await this.initializeData();
    } catch (error) {
      console.error('Failed to initialize MongoDB connection:', error);
    }
  }

  private async initializeData() {
    if (!this.clubs || !this.events || !this.users || !this.userClubMemberships) return;
    
    // Check if data already exists
    const clubCount = await this.clubs.countDocuments();
    if (clubCount > 0) return; // Data already exists
    
    // Sample clubs
    const sampleClubs = [
      {
        _id: new ObjectId(),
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
        _id: new ObjectId(),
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
        _id: new ObjectId(),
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
        _id: new ObjectId(),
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
        _id: new ObjectId(),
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
        _id: new ObjectId(),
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

    const clubInsertResult = await this.clubs.insertMany(sampleClubs);
    const clubIds = Object.values(clubInsertResult.insertedIds);

    // Sample events
    const sampleEvents = [
      {
        _id: new ObjectId(),
        clubId: toString(clubIds[0]),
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
        _id: new ObjectId(),
        clubId: toString(clubIds[2]),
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
        _id: new ObjectId(),
        clubId: toString(clubIds[1]),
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
        _id: new ObjectId(),
        clubId: toString(clubIds[3]),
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

    await this.events.insertMany(sampleEvents);

    // Sample user
    const sampleUser = {
      _id: new ObjectId(),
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

    const userResult = await this.users.insertOne(sampleUser);

    // Sample memberships
    const sampleMemberships = [
      {
        _id: new ObjectId(),
        userId: toString(userResult.insertedId),
        clubId: toString(clubIds[0]),
        role: "Active Member",
        points: 250,
        joinedAt: new Date(),
      },
      {
        _id: new ObjectId(),
        userId: toString(userResult.insertedId),
        clubId: toString(clubIds[4]),
        role: "Core Member",
        points: 180,
        joinedAt: new Date(),
      },
      {
        _id: new ObjectId(),
        userId: toString(userResult.insertedId),
        clubId: toString(clubIds[3]),
        role: "New Member",
        points: 45,
        joinedAt: new Date(),
      },
    ];

    await this.userClubMemberships.insertMany(sampleMemberships);
  }

  private toExternal<T extends { id: string }>(doc: MongoDoc<T>): T {
    const { _id, ...rest } = doc as any;
    return { ...rest, id: _id.toString() } as T;
  }

  private toExternalType<T extends { id: string }>(doc: any): T {
    if (!doc) return doc;
    const { _id, ...rest } = doc;
    return { ...rest, id: _id?.toString() || doc.id } as T;
  }

  async getUser(id: string): Promise<User | undefined> {
    if (!this.users) await this.initializeConnection();
    
    try {
      const user = await this.users!.findOne({ _id: new ObjectId(id) });
      return user ? this.toExternalType<User>(user) : undefined;
    } catch (error) {
      console.error('Error getting user:', error);
      return undefined;
    }
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    if (!this.users) await this.initializeConnection();
    
    try {
      const user = await this.users!.findOne({ email });
      return user ? this.toExternalType<User>(user) : undefined;
    } catch (error) {
      console.error('Error getting user by email:', error);
      return undefined;
    }
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    if (!this.users) await this.initializeConnection();
    
    const user: MongoDoc<User> = {
      _id: new ObjectId(),
      ...insertUser,
      avatar: insertUser.avatar || null,
      branch: insertUser.branch || null,
      course: insertUser.course || null,
      year: insertUser.year || null,
      rollNumber: insertUser.rollNumber || null,
      phoneNumber: insertUser.phoneNumber || null,
      role: insertUser.role || "student",
      isProfileComplete: insertUser.isProfileComplete || false,
      eventsAttended: 0,
      clubsJoined: 0,
      totalPoints: 0,
      createdAt: new Date()
    };
    
    await this.users!.insertOne(user);
    return this.toExternal(user);
  }

  async updateUser(id: string, updates: Partial<User>): Promise<User> {
    if (!this.users) await this.initializeConnection();
    
    const { id: _, ...updateFields } = updates;
    const result = await this.users!.findOneAndUpdate(
      { _id: new ObjectId(id) },
      { $set: updateFields },
      { returnDocument: 'after' }
    );
    
    if (!result) {
      throw new Error("User not found");
    }
    
    return this.toExternalType<User>(result);
  }

  async getClubs(): Promise<Club[]> {
    if (!this.clubs) await this.initializeConnection();
    
    const clubs = await this.clubs!.find({ isActive: true }).toArray();
    return clubs.map(club => this.toExternal(club));
  }

  async getClubsByCategory(category: string): Promise<Club[]> {
    if (!this.clubs) await this.initializeConnection();
    
    const clubs = await this.clubs!.find({ 
      isActive: true, 
      category: new RegExp(category, 'i') 
    }).toArray();
    return clubs.map(club => this.toExternal(club));
  }

  async getClub(id: string): Promise<Club | undefined> {
    if (!this.clubs) await this.initializeConnection();
    
    try {
      const club = await this.clubs!.findOne({ _id: new ObjectId(id) });
      return club ? this.toExternalType<Club>(club) : undefined;
    } catch (error) {
      console.error('Error getting club:', error);
      return undefined;
    }
  }

  async createClub(insertClub: InsertClub): Promise<Club> {
    if (!this.clubs) await this.initializeConnection();
    
    const club: MongoDoc<Club> = {
      _id: new ObjectId(),
      ...insertClub,
      presidentId: insertClub.presidentId || null,
      isActive: insertClub.isActive ?? true,
      memberCount: 0,
      totalPoints: 0,
      weeklyGrowth: 0,
      createdAt: new Date()
    };
    
    await this.clubs!.insertOne(club);
    return this.toExternal(club);
  }

  async searchClubs(query: string): Promise<Club[]> {
    if (!this.clubs) await this.initializeConnection();
    
    const clubs = await this.clubs!.find({
      isActive: true,
      $or: [
        { name: new RegExp(query, 'i') },
        { description: new RegExp(query, 'i') },
        { category: new RegExp(query, 'i') }
      ]
    }).toArray();
    
    return clubs.map(club => this.toExternal(club));
  }

  async getEvents(): Promise<Event[]> {
    if (!this.events) await this.initializeConnection();
    
    const events = await this.events!.find({ isActive: true }).toArray();
    return events.map(event => this.toExternal(event));
  }

  async getEvent(id: string): Promise<Event | undefined> {
    if (!this.events) await this.initializeConnection();
    
    try {
      const event = await this.events!.findOne({ _id: new ObjectId(id) });
      return event ? this.toExternalType<Event>(event) : undefined;
    } catch (error) {
      console.error('Error getting event:', error);
      return undefined;
    }
  }

  async createEvent(insertEvent: InsertEvent): Promise<Event> {
    if (!this.events) await this.initializeConnection();
    
    const event: MongoDoc<Event> = {
      _id: new ObjectId(),
      ...insertEvent,
      isActive: insertEvent.isActive ?? true,
      registrationCount: 0,
      createdAt: new Date()
    };
    
    await this.events!.insertOne(event);
    return this.toExternal(event);
  }

  async getEventsByClub(clubId: string): Promise<Event[]> {
    if (!this.events) await this.initializeConnection();
    
    const events = await this.events!.find({ 
      isActive: true, 
      clubId 
    }).toArray();
    
    return events.map(event => this.toExternal(event));
  }

  async joinClub(insertMembership: InsertUserClubMembership): Promise<UserClubMembership> {
    if (!this.userClubMemberships || !this.clubs) await this.initializeConnection();
    
    const membership: MongoDoc<UserClubMembership> = {
      _id: new ObjectId(),
      ...insertMembership,
      role: insertMembership.role || "member",
      points: 0,
      joinedAt: new Date()
    };
    
    await this.userClubMemberships!.insertOne(membership);
    
    // Update club member count
    await this.clubs!.updateOne(
      { _id: new ObjectId(insertMembership.clubId) },
      { $inc: { memberCount: 1 } }
    );
    
    return this.toExternal(membership);
  }

  async getUserClubMemberships(userId: string): Promise<(UserClubMembership & { club: Club })[]> {
    if (!this.userClubMemberships || !this.clubs) await this.initializeConnection();
    
    const memberships = await this.userClubMemberships!.find({ userId }).toArray();
    
    const result = [];
    for (const membership of memberships) {
      const club = await this.clubs!.findOne({ _id: new ObjectId(membership.clubId) });
      if (club) {
        result.push({
          ...this.toExternal(membership),
          club: this.toExternal(club)
        });
      }
    }
    
    return result;
  }

  async getClubMemberships(clubId: string): Promise<(UserClubMembership & { user: User })[]> {
    if (!this.userClubMemberships || !this.users) await this.initializeConnection();
    
    const memberships = await this.userClubMemberships!.find({ clubId }).toArray();
    
    const result = [];
    for (const membership of memberships) {
      const user = await this.users!.findOne({ _id: new ObjectId(membership.userId) });
      if (user) {
        result.push({
          ...this.toExternal(membership),
          user: this.toExternal(user)
        });
      }
    }
    
    return result;
  }

  async registerForEvent(insertRegistration: InsertUserEventRegistration): Promise<UserEventRegistration> {
    if (!this.userEventRegistrations || !this.events) await this.initializeConnection();
    
    const registration: MongoDoc<UserEventRegistration> = {
      _id: new ObjectId(),
      ...insertRegistration,
      registeredAt: new Date()
    };
    
    await this.userEventRegistrations!.insertOne(registration);
    
    // Update event registration count
    await this.events!.updateOne(
      { _id: new ObjectId(insertRegistration.eventId) },
      { $inc: { registrationCount: 1 } }
    );
    
    return this.toExternal(registration);
  }

  async getUserEventRegistrations(userId: string): Promise<(UserEventRegistration & { event: Event })[]> {
    if (!this.userEventRegistrations || !this.events) await this.initializeConnection();
    
    const registrations = await this.userEventRegistrations!.find({ userId }).toArray();
    
    const result = [];
    for (const registration of registrations) {
      const event = await this.events!.findOne({ _id: new ObjectId(registration.eventId) });
      if (event) {
        result.push({
          ...this.toExternalType<UserEventRegistration>(registration),
          event: this.toExternalType<Event>(event)
        });
      }
    }
    
    return result;
  }

  async getClubLeaderboard(): Promise<Club[]> {
    if (!this.clubs) await this.initializeConnection();
    
    const clubs = await this.clubs!.find({ isActive: true })
      .sort({ totalPoints: -1 })
      .toArray();
      
    return clubs.map(club => this.toExternal(club));
  }

  async getStats(): Promise<{
    totalClubs: number;
    totalStudents: number;
    monthlyEvents: number;
    totalEvents: number;
    newMembers: number;
    activeClubs: number;
  }> {
    if (!this.clubs || !this.events || !this.users) await this.initializeConnection();
    
    const [clubCount, eventCount, userCount, activeClubCount] = await Promise.all([
      this.clubs!.countDocuments({ isActive: true }),
      this.events!.countDocuments({ isActive: true }),
      this.users!.countDocuments(),
      this.clubs!.countDocuments({ isActive: true, weeklyGrowth: { $gt: 0 } })
    ]);
    
    return {
      totalClubs: clubCount,
      totalStudents: userCount,
      monthlyEvents: eventCount,
      totalEvents: eventCount,
      newMembers: 89,
      activeClubs: activeClubCount,
    };
  }
}

// Use MongoDB storage in production or development based on environment
const useMongoStorage = process.env.STORAGE !== 'mem' && process.env.NODE_ENV !== 'test';
export const storage = useMongoStorage ? new MongoStorage() : new MongoStorage();
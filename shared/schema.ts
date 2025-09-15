import { z } from "zod";

// User Schemas
export const userSchema = z.object({
  id: z.string(),
  email: z.string().email(),
  name: z.string(),
  avatar: z.string().nullable(),
  branch: z.string().nullable(),
  course: z.string().nullable(),
  year: z.number().nullable(),
  rollNumber: z.string().nullable(),
  phoneNumber: z.string().nullable(),
  role: z.string().default("student"), // student, admin, club_president
  isProfileComplete: z.boolean().default(false),
  eventsAttended: z.number().default(0),
  clubsJoined: z.number().default(0),
  totalPoints: z.number().default(0),
  createdAt: z.date(),
});

export const insertUserSchema = userSchema.omit({
  id: true,
  createdAt: true,
  eventsAttended: true,
  clubsJoined: true,
  totalPoints: true,
});

// Club Schemas
export const clubSchema = z.object({
  id: z.string(),
  name: z.string(),
  description: z.string(),
  category: z.string(),
  icon: z.string(),
  imageUrl: z.string(),
  presidentId: z.string().nullable(),
  memberCount: z.number().default(0),
  totalPoints: z.number().default(0),
  weeklyGrowth: z.number().default(0),
  isActive: z.boolean().default(true),
  createdAt: z.date(),
});

export const insertClubSchema = clubSchema.omit({
  id: true,
  createdAt: true,
});

// Event Schemas
export const eventSchema = z.object({
  id: z.string(),
  clubId: z.string(),
  title: z.string(),
  description: z.string(),
  category: z.string(),
  imageUrl: z.string(),
  date: z.string(),
  time: z.string(),
  location: z.string(),
  registrationCount: z.number().default(0),
  isActive: z.boolean().default(true),
  createdAt: z.date(),
});

export const insertEventSchema = eventSchema.omit({
  id: true,
  createdAt: true,
});

// User Club Membership Schemas
export const userClubMembershipSchema = z.object({
  id: z.string(),
  userId: z.string(),
  clubId: z.string(),
  role: z.string().default("member"),
  points: z.number().default(0),
  joinedAt: z.date(),
});

export const insertUserClubMembershipSchema = userClubMembershipSchema.omit({
  id: true,
  joinedAt: true,
});

// User Event Registration Schemas
export const userEventRegistrationSchema = z.object({
  id: z.string(),
  userId: z.string(),
  eventId: z.string(),
  registeredAt: z.date(),
});

export const insertUserEventRegistrationSchema = userEventRegistrationSchema.omit({
  id: true,
  registeredAt: true,
});

// Club Join Request Schemas
export const clubJoinRequestSchema = z.object({
  id: z.string(),
  userId: z.string(),
  clubId: z.string(),
  status: z.string().default("pending"), // pending, approved, rejected
  message: z.string().nullable(),
  reviewedBy: z.string().nullable(),
  reviewedAt: z.date().nullable(),
  createdAt: z.date(),
});

export const insertClubJoinRequestSchema = clubJoinRequestSchema.omit({
  id: true,
  createdAt: true,
  reviewedAt: true,
});

// Type exports
export type User = z.infer<typeof userSchema>;
export type InsertUser = z.infer<typeof insertUserSchema>;
export type Club = z.infer<typeof clubSchema>;
export type InsertClub = z.infer<typeof insertClubSchema>;
export type Event = z.infer<typeof eventSchema>;
export type InsertEvent = z.infer<typeof insertEventSchema>;
export type UserClubMembership = z.infer<typeof userClubMembershipSchema>;
export type InsertUserClubMembership = z.infer<typeof insertUserClubMembershipSchema>;
export type UserEventRegistration = z.infer<typeof userEventRegistrationSchema>;
export type InsertUserEventRegistration = z.infer<typeof insertUserEventRegistrationSchema>;
export type ClubJoinRequest = z.infer<typeof clubJoinRequestSchema>;
export type InsertClubJoinRequest = z.infer<typeof insertClubJoinRequestSchema>;
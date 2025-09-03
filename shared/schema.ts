import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, timestamp, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: text("email").notNull().unique(),
  name: text("name").notNull(),
  avatar: text("avatar"),
  branch: text("branch"), // Computer Science, Electronics, etc.
  course: text("course"), // BTech, MTech, PhD
  year: integer("year"), // 1, 2, 3, 4
  rollNumber: text("roll_number").unique(),
  phoneNumber: text("phone_number"),
  role: text("role").notNull().default("student"), // student, admin, club_president
  isProfileComplete: boolean("is_profile_complete").notNull().default(false),
  eventsAttended: integer("events_attended").notNull().default(0),
  clubsJoined: integer("clubs_joined").notNull().default(0),
  totalPoints: integer("total_points").notNull().default(0),
  createdAt: timestamp("created_at").notNull().default(sql`now()`),
});

export const clubs = pgTable("clubs", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  description: text("description").notNull(),
  category: text("category").notNull(),
  icon: text("icon").notNull(),
  imageUrl: text("image_url").notNull(),
  presidentId: varchar("president_id").references(() => users.id),
  memberCount: integer("member_count").notNull().default(0),
  totalPoints: integer("total_points").notNull().default(0),
  weeklyGrowth: integer("weekly_growth").notNull().default(0),
  isActive: boolean("is_active").notNull().default(true),
  createdAt: timestamp("created_at").notNull().default(sql`now()`),
});

export const events = pgTable("events", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  clubId: varchar("club_id").notNull().references(() => clubs.id),
  title: text("title").notNull(),
  description: text("description").notNull(),
  category: text("category").notNull(),
  imageUrl: text("image_url").notNull(),
  date: text("date").notNull(),
  time: text("time").notNull(),
  location: text("location").notNull(),
  registrationCount: integer("registration_count").notNull().default(0),
  isActive: boolean("is_active").notNull().default(true),
  createdAt: timestamp("created_at").notNull().default(sql`now()`),
});

export const userClubMemberships = pgTable("user_club_memberships", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id),
  clubId: varchar("club_id").notNull().references(() => clubs.id),
  role: text("role").notNull().default("member"),
  points: integer("points").notNull().default(0),
  joinedAt: timestamp("joined_at").notNull().default(sql`now()`),
});

export const userEventRegistrations = pgTable("user_event_registrations", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id),
  eventId: varchar("event_id").notNull().references(() => events.id),
  registeredAt: timestamp("registered_at").notNull().default(sql`now()`),
});

export const clubJoinRequests = pgTable("club_join_requests", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id),
  clubId: varchar("club_id").notNull().references(() => clubs.id),
  status: text("status").notNull().default("pending"), // pending, approved, rejected
  message: text("message"), // Optional message from student
  reviewedBy: varchar("reviewed_by").references(() => users.id),
  reviewedAt: timestamp("reviewed_at"),
  createdAt: timestamp("created_at").notNull().default(sql`now()`),
});

export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
  createdAt: true,
  eventsAttended: true,
  clubsJoined: true,
  totalPoints: true,
});

export const insertClubSchema = createInsertSchema(clubs).omit({
  id: true,
  createdAt: true,
});

export const insertEventSchema = createInsertSchema(events).omit({
  id: true,
  createdAt: true,
});

export const insertUserClubMembershipSchema = createInsertSchema(userClubMemberships).omit({
  id: true,
  joinedAt: true,
});

export const insertUserEventRegistrationSchema = createInsertSchema(userEventRegistrations).omit({
  id: true,
  registeredAt: true,
});

export const insertClubJoinRequestSchema = createInsertSchema(clubJoinRequests).omit({
  id: true,
  createdAt: true,
  reviewedAt: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type InsertClub = z.infer<typeof insertClubSchema>;
export type Club = typeof clubs.$inferSelect;
export type InsertEvent = z.infer<typeof insertEventSchema>;
export type Event = typeof events.$inferSelect;
export type InsertUserClubMembership = z.infer<typeof insertUserClubMembershipSchema>;
export type UserClubMembership = typeof userClubMemberships.$inferSelect;
export type InsertUserEventRegistration = z.infer<typeof insertUserEventRegistrationSchema>;
export type UserEventRegistration = typeof userEventRegistrations.$inferSelect;
export type InsertClubJoinRequest = z.infer<typeof insertClubJoinRequestSchema>;
export type ClubJoinRequest = typeof clubJoinRequests.$inferSelect;

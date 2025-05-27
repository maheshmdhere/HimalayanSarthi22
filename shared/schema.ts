import { pgTable, text, serial, integer, boolean, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const tourPackages = pgTable("tour_packages", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  category: text("category").notNull(), // himachal, kashmir, uttarakhand, religious
  description: text("description").notNull(),
  duration: text("duration").notNull(),
  price: integer("price").notNull(),
  originalPrice: integer("original_price"),
  rating: text("rating").notNull().default("4.5"),
  reviewCount: integer("review_count").notNull().default(0),
  imageUrl: text("image_url").notNull(),
  destinations: text("destinations").array().notNull(),
  inclusions: text("inclusions").array().notNull(),
  exclusions: text("exclusions").array().notNull(),
  itinerary: text("itinerary").array().notNull(),
  isPopular: boolean("is_popular").default(false),
  createdAt: timestamp("created_at").defaultNow(),
});

export const cabServices = pgTable("cab_services", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  type: text("type").notNull(),
  dailyRateMin: integer("daily_rate_min").notNull(),
  dailyRateMax: integer("daily_rate_max").notNull(),
  passengers: integer("passengers").notNull(),
  luggage: text("luggage").notNull(),
  features: text("features").array().notNull(),
  imageUrl: text("image_url").notNull(),
  description: text("description").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const inquiries = pgTable("inquiries", {
  id: serial("id").primaryKey(),
  firstName: text("first_name").notNull(),
  lastName: text("last_name").notNull(),
  email: text("email").notNull(),
  phone: text("phone").notNull(),
  destination: text("destination"),
  message: text("message"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export const insertTourPackageSchema = createInsertSchema(tourPackages).omit({
  id: true,
  createdAt: true,
});

export const insertCabServiceSchema = createInsertSchema(cabServices, {
  name: z.string().min(1),
  type: z.string().min(1),
  dailyRateMin: z.number().positive(),
  dailyRateMax: z.number().positive(),
  passengers: z.number().positive(),
  luggage: z.string().min(1),
  features: z.array(z.string()),
  description: z.string().min(1),
  imageUrl: z.string().url(),
});

export const insertInquirySchema = createInsertSchema(inquiries).omit({
  id: true,
  createdAt: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

export type TourPackage = typeof tourPackages.$inferSelect;
export type InsertTourPackage = z.infer<typeof insertTourPackageSchema>;

export type CabService = typeof cabServices.$inferSelect;
export type InsertCabService = z.infer<typeof insertCabServiceSchema>;

export type Inquiry = typeof inquiries.$inferSelect;
export type InsertInquiry = z.infer<typeof insertInquirySchema>;
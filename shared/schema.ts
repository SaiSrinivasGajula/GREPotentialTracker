import { pgTable, text, serial, integer, boolean, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

// GRE Assessment Lead Schema
export const leads = pgTable("leads", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  phone: text("phone").notNull(),
  education: text("education"),
  targetCountries: text("target_countries").array(),
  answers: jsonb("answers"),
  quantScore: integer("quant_score"),
  verbalScore: integer("verbal_score"),
  totalScore: integer("total_score"),
  testType: text("test_type").default("GRE"), // Add test type field
  createdAt: text("created_at").notNull(),
});

export const insertLeadSchema = createInsertSchema(leads).omit({
  id: true,
});

export type InsertLead = z.infer<typeof insertLeadSchema>;
export type Lead = typeof leads.$inferSelect;

// Extended validation schema for the lead form
export const leadFormSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters" }),
  email: z.string().email({ message: "Please enter a valid email address" }),
  phone: z.string().min(10, { message: "Please enter a valid phone number" }),
  education: z.string().optional(),
  targetCountries: z.array(z.string()).optional(),
  answers: z.record(z.string(), z.string()).optional(),
  consent: z.boolean().refine((val) => val === true, {
    message: "You must accept the terms",
  }),
  quantScore: z.number().optional(),
  verbalScore: z.number().optional(),
  totalScore: z.number().optional(),
  testType: z.string().optional(),
});

export type LeadFormData = z.infer<typeof leadFormSchema>;

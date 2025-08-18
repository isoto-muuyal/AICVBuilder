import { sql } from "drizzle-orm";
import { pgTable, text, varchar, jsonb, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const cvs = pgTable("cvs", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  personalInfo: jsonb("personal_info").notNull(),
  workExperience: jsonb("work_experience").notNull().default('[]'),
  education: jsonb("education").notNull().default('[]'),
  skills: text("skills").array().notNull().default(sql`'{}'`),
  projects: jsonb("projects").notNull().default('[]'),
  template: varchar("template", { length: 50 }).notNull().default('classic'),
  sectionOrder: text("section_order").array().notNull().default(sql`'{"personalInfo","workExperience","education","skills","projects"}'`),
  createdAt: timestamp("created_at").default(sql`now()`).notNull(),
  updatedAt: timestamp("updated_at").default(sql`now()`).notNull(),
});

// Personal Info Schema
export const personalInfoSchema = z.object({
  name: z.string().default(""),
  title: z.string().default(""),
  email: z.string().default(""),
  phone: z.string().default(""),
  summary: z.string().default(""),
});

// Work Experience Schema
export const workExperienceSchema = z.object({
  id: z.string(),
  company: z.string().default(""),
  position: z.string().default(""),
  startDate: z.string().default(""),
  endDate: z.string().default(""),
  description: z.string().default(""),
});

// Education Schema
export const educationSchema = z.object({
  id: z.string(),
  institution: z.string().default(""),
  degree: z.string().default(""),
  startDate: z.string().default(""),
  endDate: z.string().default(""),
});

// Project Schema
export const projectSchema = z.object({
  id: z.string(),
  name: z.string().default(""),
  description: z.string().default(""),
  link: z.string().optional(),
});

// Complete CV Schema
export const cvSchema = z.object({
  personalInfo: personalInfoSchema,
  workExperience: z.array(workExperienceSchema),
  education: z.array(educationSchema),
  skills: z.array(z.string()),
  projects: z.array(projectSchema),
  template: z.enum(['classic', 'modern']).default('classic'),
  sectionOrder: z.array(z.string()).default(['personalInfo', 'workExperience', 'education', 'skills', 'projects']),
});

export const insertCvSchema = createInsertSchema(cvs).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

// AI Enhancement schemas
export const aiEnhancementRequestSchema = z.object({
  text: z.string().min(1, "Text is required"),
  type: z.enum(['summary', 'experience', 'project']),
});

export type PersonalInfo = z.infer<typeof personalInfoSchema>;
export type WorkExperience = z.infer<typeof workExperienceSchema>;
export type Education = z.infer<typeof educationSchema>;
export type Project = z.infer<typeof projectSchema>;
export type CVData = z.infer<typeof cvSchema>;
export type InsertCv = z.infer<typeof insertCvSchema>;
export type CV = typeof cvs.$inferSelect;
export type AIEnhancementRequest = z.infer<typeof aiEnhancementRequestSchema>;

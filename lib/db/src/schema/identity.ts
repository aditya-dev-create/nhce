import { pgTable, text, boolean, timestamp, serial } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const identityTable = pgTable("identity_verifications", {
  id: serial("id").primaryKey(),
  userId: text("user_id").notNull().unique(),
  verified: boolean("verified").notNull().default(false),
  status: text("status").notNull().default("unverified"),
  documentType: text("document_type"),
  documentName: text("document_name"),
  submittedAt: timestamp("submitted_at"),
  verifiedAt: timestamp("verified_at"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const insertIdentitySchema = createInsertSchema(identityTable).omit({ id: true, createdAt: true });
export type InsertIdentity = z.infer<typeof insertIdentitySchema>;
export type Identity = typeof identityTable.$inferSelect;

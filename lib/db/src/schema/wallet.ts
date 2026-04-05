import { pgTable, text, numeric, timestamp, serial } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const walletsTable = pgTable("wallets", {
  id: serial("id").primaryKey(),
  userId: text("user_id").notNull().unique(),
  balanceUsd: numeric("balance_usd", { precision: 18, scale: 6 }).notNull().default("0"),
  balanceInr: numeric("balance_inr", { precision: 18, scale: 6 }).notNull().default("0"),
  balanceEur: numeric("balance_eur", { precision: 18, scale: 6 }).notNull().default("0"),
  totalEarningsUsd: numeric("total_earnings_usd", { precision: 18, scale: 6 }).notNull().default("0"),
  savedVsTraditionalUsd: numeric("saved_vs_traditional_usd", { precision: 18, scale: 6 }).notNull().default("0"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const insertWalletSchema = createInsertSchema(walletsTable).omit({ id: true, createdAt: true, updatedAt: true });
export type InsertWallet = z.infer<typeof insertWalletSchema>;
export type Wallet = typeof walletsTable.$inferSelect;

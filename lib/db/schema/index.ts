import { pgTable, text, integer, serial, timestamp } from "drizzle-orm/pg-core";

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  createdAt: timestamp("createdAt").defaultNow(),
});
export const posts = pgTable("posts", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  content: text("content"),
  userId: integer("user_id").references(() => users.id),
  createdAt: timestamp("created_at").defaultNow(),
});

export const listBaju = pgTable("list_baju", {
  id: serial("id").primaryKey(),
  namaBarang: text("nama_barang").notNull(),
  kodeBarang: text("kode_barang").notNull(),
  category: text("category").notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;
export type Post = typeof posts.$inferSelect;
export type InsertPost = typeof posts.$inferInsert;
export type ListBaju = typeof listBaju.$inferSelect;
export type InsertListBaju = typeof listBaju.$inferInsert;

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

// Contoh tabel baru: products
export const products = pgTable("products", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  price: integer("price").notNull(), // harga dalam sen
  description: text("description"),
  createdAt: timestamp("created_at").defaultNow(),
});

// Contoh tabel baru: orders
export const orders = pgTable("orders", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").references(() => users.id),
  productId: integer("product_id").references(() => products.id),
  quantity: integer("quantity").notNull(),
  orderDate: timestamp("order_date").defaultNow(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;
export type Post = typeof posts.$inferSelect;
export type InsertPost = typeof posts.$inferInsert;
export type ListBaju = typeof listBaju.$inferSelect;
export type InsertListBaju = typeof listBaju.$inferInsert;
// Tambahkan type untuk tabel baru
export type Product = typeof products.$inferSelect;
export type InsertProduct = typeof products.$inferInsert;
export type Order = typeof orders.$inferSelect;
export type InsertOrder = typeof orders.$inferInsert;

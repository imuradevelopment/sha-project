import { pgTable, text, serial, integer, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema, createSelectSchema } from "drizzle-zod";
import { z } from "zod";

export const arts = pgTable("arts", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  htmlCode: text("html_code").notNull(),
  tags: text("tags").array().notNull(),
  views: integer("views").notNull().default(0),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertArtSchema = createInsertSchema(arts)
  .omit({ id: true, views: true, createdAt: true })
  .extend({
    title: z.string().min(1, "タイトルを入力してください"),
    description: z.string().min(1, "説明を入力してください"),
    htmlCode: z.string().min(1, "HTMLコードを入力してください"),
    tags: z.array(z.string()).min(1, "1つ以上のタグを入力してください"),
  });

export type InsertArt = z.infer<typeof insertArtSchema>;
export type Art = typeof arts.$inferSelect;

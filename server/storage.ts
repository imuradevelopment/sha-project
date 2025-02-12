import { arts, type Art, type InsertArt } from "@shared/schema";
import { db } from "./db";
import { eq, ilike, desc, sql } from "drizzle-orm";

export interface IStorage {
  createArt(art: InsertArt): Promise<Art>;
  getArt(id: number): Promise<Art | undefined>;
  incrementViews(id: number): Promise<void>;
  searchArts(query: string): Promise<Art[]>;
  getTopArts(limit: number): Promise<Art[]>;
}

export class DatabaseStorage implements IStorage {
  async createArt(insertArt: InsertArt): Promise<Art> {
    const [art] = await db
      .insert(arts)
      .values({
        title: insertArt.title,
        description: insertArt.description,
        htmlCode: insertArt.htmlCode,
        tags: insertArt.tags,
      })
      .returning();
    return art;
  }

  async getArt(id: number): Promise<Art | undefined> {
    const [art] = await db.select().from(arts).where(eq(arts.id, id));
    return art;
  }

  async incrementViews(id: number): Promise<void> {
    await db
      .update(arts)
      .set({
        views: sql`${arts.views} + 1`,
      })
      .where(eq(arts.id, id));
  }

  async searchArts(query: string): Promise<Art[]> {
    return db
      .select()
      .from(arts)
      .where(
        ilike(arts.title, `%${query}%`)
      )
      .orderBy(desc(arts.views));
  }

  async getTopArts(limit: number): Promise<Art[]> {
    return db
      .select()
      .from(arts)
      .orderBy(desc(arts.views))
      .limit(limit);
  }
}

export const storage = new DatabaseStorage();

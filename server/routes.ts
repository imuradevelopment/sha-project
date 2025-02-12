import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertArtSchema } from "@shared/schema";

export function registerRoutes(app: Express): Server {
  app.post("/api/arts", async (req, res) => {
    try {
      const artData = insertArtSchema.parse(req.body);
      const art = await storage.createArt(artData);
      res.json(art);
    } catch (error) {
      console.error("Create art error:", error);
      res.status(400).json({ message: "入力データが不正です" });
    }
  });

  app.get("/api/arts/top", async (_req, res) => {
    try {
      const arts = await storage.getTopArts(10);
      res.json(arts);
    } catch (error) {
      console.error("Get top arts error:", error);
      res.status(500).json({ message: "サーバーエラーが発生しました" });
    }
  });

  app.get("/api/arts/search", async (req, res) => {
    try {
      const query = req.query.q as string;
      const arts = await storage.searchArts(query);
      res.json(arts);
    } catch (error) {
      console.error("Search arts error:", error);
      res.status(500).json({ message: "検索中にエラーが発生しました" });
    }
  });

  app.get("/api/arts/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const art = await storage.getArt(id);
      if (!art) {
        return res.status(404).json({ message: "アートが見つかりません" });
      }
      await storage.incrementViews(id);
      res.json(art);
    } catch (error) {
      console.error("Get art error:", error);
      res.status(500).json({ message: "サーバーエラーが発生しました" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
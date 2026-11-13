import { Request, Response } from "express";
import { eq, asc } from "drizzle-orm";
import { db } from "../db/index.js";
import { reels } from "../db/schema.js";

export async function getAllReels(req: Request, res: Response) {
  try {
    const list = await db.query.reels.findMany({
      orderBy: [asc(reels.sortOrder)],
    });
    res.json({ success: true, data: list });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
}

export async function createReel(req: Request, res: Response) {
  try {
    const body = req.body;
    const now = new Date().toISOString();
    const [created] = await db
      .insert(reels)
      .values({
        ...body,
        createdAt: now,
        updatedAt: now,
      })
      .returning();
    res.status(201).json({ success: true, data: created });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
}

export async function updateReel(req: Request, res: Response) {
  try {
    const id = parseInt(String(req.params.id), 10);
    const body = req.body;
    const [updated] = await db
      .update(reels)
      .set({
        ...body,
        updatedAt: new Date().toISOString(),
      })
      .where(eq(reels.id, id))
      .returning();
    res.json({ success: true, data: updated });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
}

export async function deleteReel(req: Request, res: Response) {
  try {
    const id = parseInt(String(req.params.id), 10);
    await db.delete(reels).where(eq(reels.id, id));
    res.json({ success: true, message: "Reel deleted" });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
}

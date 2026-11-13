import { Request, Response } from "express";
import { eq, asc } from "drizzle-orm";
import { db } from "../db/index.js";
import { galleryItems } from "../db/schema.js";

export async function getAllGallery(req: Request, res: Response) {
  try {
    const list = await db.query.galleryItems.findMany({
      orderBy: [asc(galleryItems.sortOrder)],
    });
    res.json({ success: true, data: list });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
}

export async function createGalleryItem(req: Request, res: Response) {
  try {
    const body = req.body;
    const now = new Date().toISOString();
    const [created] = await db
      .insert(galleryItems)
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

export async function deleteGalleryItem(req: Request, res: Response) {
  try {
    const id = parseInt(String(req.params.id), 10);
    await db.delete(galleryItems).where(eq(galleryItems.id, id));
    res.json({ success: true, message: "Gallery item deleted" });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
}

import { Request, Response } from "express";
import { eq } from "drizzle-orm";
import { db } from "../db/index.js";
import { settings } from "../db/schema.js";

export async function getSettings(req: Request, res: Response) {
  try {
    const data = await db.query.settings.findFirst();
    res.json({ success: true, data });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
}

export async function updateSettings(req: Request, res: Response) {
  try {
    const body = req.body;
    const existing = await db.query.settings.findFirst();

    if (!existing) {
      const now = new Date().toISOString();
      const [created] = await db
        .insert(settings)
        .values({
          ...body,
          createdAt: now,
          updatedAt: now,
        })
        .returning();
      return res.json({ success: true, data: created });
    }

    const [updated] = await db
      .update(settings)
      .set({
        ...body,
        updatedAt: new Date().toISOString(),
      })
      .where(eq(settings.id, existing.id))
      .returning();

    res.json({ success: true, data: updated });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
}


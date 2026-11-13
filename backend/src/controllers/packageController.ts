import { Request, Response } from "express";
import { eq, asc } from "drizzle-orm";
import { db } from "../db/index.js";
import { packages } from "../db/schema.js";

export async function getAllPackages(req: Request, res: Response) {
  try {
    const list = await db.query.packages.findMany({
      orderBy: [asc(packages.sortOrder)],
    });
    res.json({ success: true, data: list });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
}

export async function createPackage(req: Request, res: Response) {
  try {
    const body = req.body;
    const now = new Date().toISOString();
    const [created] = await db
      .insert(packages)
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

export async function updatePackage(req: Request, res: Response) {
  try {
    const id = parseInt(String(req.params.id), 10);
    const body = req.body;
    const [updated] = await db
      .update(packages)
      .set({
        ...body,
        updatedAt: new Date().toISOString(),
      })
      .where(eq(packages.id, id))
      .returning();
    res.json({ success: true, data: updated });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
}

export async function deletePackage(req: Request, res: Response) {
  try {
    const id = parseInt(String(req.params.id), 10);
    await db.delete(packages).where(eq(packages.id, id));
    res.json({ success: true, message: "Package deleted" });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
}

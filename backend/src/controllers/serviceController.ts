import { Request, Response } from "express";
import { eq, asc, and } from "drizzle-orm";
import { db } from "../db/index.js";
import { services, categories } from "../db/schema.js";

export async function getAllServices(req: Request, res: Response) {
  try {
    const { category } = req.query;

    let list;
    if (category) {
      list = await db.query.services.findMany({
        where: eq(services.categorySlug, String(category)),
        orderBy: [asc(services.sortOrder)],
      });
    } else {
      list = await db.query.services.findMany({
        orderBy: [asc(services.sortOrder)],
      });
    }

    res.json({ success: true, data: list });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
}

export async function getServiceBySlug(req: Request, res: Response) {
  try {
    const slug = String(req.params.slug);
    const service = await db.query.services.findFirst({
      where: (s, { eq }) => eq(s.slug, slug),
    });

    if (!service) {
      return res.status(404).json({ success: false, error: "Service not found" });
    }

    res.json({ success: true, data: service });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
}

export async function createService(req: Request, res: Response) {
  try {
    const body = req.body;
    if (!body.name || !body.slug) {
      return res.status(400).json({ success: false, error: "Name and slug are required" });
    }

    const now = new Date().toISOString();
    const [created] = await db
      .insert(services)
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

export async function updateService(req: Request, res: Response) {
  try {
    const id = parseInt(String(req.params.id), 10);
    const body = req.body;

    const [updated] = await db
      .update(services)
      .set({
        ...body,
        updatedAt: new Date().toISOString(),
      })
      .where(eq(services.id, id))
      .returning();

    if (!updated) {
      return res.status(404).json({ success: false, error: "Service not found" });
    }

    res.json({ success: true, data: updated });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
}

export async function deleteService(req: Request, res: Response) {
  try {
    const id = parseInt(String(req.params.id), 10);
    await db.delete(services).where(eq(services.id, id));
    res.json({ success: true, message: "Service deleted" });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
}

export async function reorderServices(req: Request, res: Response) {
  try {
    const { items } = req.body;
    if (!Array.isArray(items)) {
      return res.status(400).json({ success: false, error: "Items array is required" });
    }

    for (const item of items) {
      await db
        .update(services)
        .set({ sortOrder: item.sortOrder })
        .where(eq(services.id, item.id));
    }

    res.json({ success: true, message: "Services reordered" });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
}

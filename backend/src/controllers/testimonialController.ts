import { Request, Response } from "express";
import { eq, asc } from "drizzle-orm";
import { db } from "../db/index.js";
import { testimonials } from "../db/schema.js";

export async function getAllTestimonials(req: Request, res: Response) {
  try {
    const list = await db.query.testimonials.findMany({
      orderBy: [asc(testimonials.sortOrder)],
    });
    res.json({ success: true, data: list });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
}

export async function createTestimonial(req: Request, res: Response) {
  try {
    const body = req.body;
    const now = new Date().toISOString();
    const [created] = await db
      .insert(testimonials)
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

export async function updateTestimonial(req: Request, res: Response) {
  try {
    const id = parseInt(String(req.params.id), 10);
    const body = req.body;
    const [updated] = await db
      .update(testimonials)
      .set({
        ...body,
        updatedAt: new Date().toISOString(),
      })
      .where(eq(testimonials.id, id))
      .returning();
    res.json({ success: true, data: updated });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
}

export async function deleteTestimonial(req: Request, res: Response) {
  try {
    const id = parseInt(String(req.params.id), 10);
    await db.delete(testimonials).where(eq(testimonials.id, id));
    res.json({ success: true, message: "Testimonial deleted" });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
}

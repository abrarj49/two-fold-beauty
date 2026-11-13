import { Request, Response } from "express";
import { eq, asc } from "drizzle-orm";
import { db } from "../db/index.js";
import { categories, services } from "../db/schema.js";

export async function getAllCategories(req: Request, res: Response) {
  try {
    const list = await db.query.categories.findMany({
      orderBy: [asc(categories.sortOrder)],
    });
    res.json({ success: true, data: list });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
}

export async function getCategoryBySlug(req: Request, res: Response) {
  try {
    const slug = String(req.params.slug);
    const category = await db.query.categories.findFirst({
      where: (cat, { eq }) => eq(cat.slug, slug),
    });

    if (!category) {
      return res.status(404).json({ success: false, error: "Category not found" });
    }

    // Attach services belonging to this category
    const catServices = await db.query.services.findMany({
      where: (svc, { eq }) => eq(svc.categoryId, category.id),
      orderBy: [asc(services.sortOrder)],
    });

    res.json({ success: true, data: { ...category, services: catServices } });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
}

export async function createCategory(req: Request, res: Response) {
  try {
    const { name, slug, tagline, description, heroImage, coverImage, sortOrder, isActive, seo } =
      req.body;

    if (!name || !slug) {
      return res.status(400).json({ success: false, error: "Name and slug are required" });
    }

    const now = new Date().toISOString();
    const [created] = await db
      .insert(categories)
      .values({
        name,
        slug,
        tagline: tagline || null,
        description: description || null,
        heroImage: heroImage || null,
        coverImage: coverImage || null,
        sortOrder: sortOrder || 0,
        isActive: isActive !== undefined ? (isActive ? 1 : 0) : 1,
        seo: seo || null,
        createdAt: now,
        updatedAt: now,
      })
      .returning();

    res.status(201).json({ success: true, data: created });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
}

export async function updateCategory(req: Request, res: Response) {
  try {
    const id = parseInt(String(req.params.id), 10);
    const body = req.body;

    const [updated] = await db
      .update(categories)
      .set({
        ...body,
        updatedAt: new Date().toISOString(),
      })
      .where(eq(categories.id, id))
      .returning();

    if (!updated) {
      return res.status(404).json({ success: false, error: "Category not found" });
    }

    res.json({ success: true, data: updated });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
}

export async function deleteCategory(req: Request, res: Response) {
  try {
    const id = parseInt(String(req.params.id), 10);
    await db.delete(categories).where(eq(categories.id, id));
    res.json({ success: true, message: "Category deleted" });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
}

export async function reorderCategories(req: Request, res: Response) {
  try {
    const { items } = req.body; // array of { id, sortOrder }
    if (!Array.isArray(items)) {
      return res.status(400).json({ success: false, error: "Items array is required" });
    }

    for (const item of items) {
      await db
        .update(categories)
        .set({ sortOrder: item.sortOrder })
        .where(eq(categories.id, item.id));
    }

    res.json({ success: true, message: "Reordered successfully" });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
}

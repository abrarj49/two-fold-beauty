import { Request, Response } from "express";
import { eq, desc } from "drizzle-orm";
import { db } from "../db/index.js";
import { contactMessages, subscribers } from "../db/schema.js";

export async function createContact(req: Request, res: Response) {
  try {
    const { name, phone, email, service, message } = req.body;

    if (!name || !phone || !message) {
      return res.status(400).json({
        success: false,
        error: "Name, phone, and message are required.",
      });
    }

    const now = new Date().toISOString();
    const [created] = await db
      .insert(contactMessages)
      .values({
        name,
        phone,
        email: email || null,
        service: service || null,
        message,
        isRead: 0,
        createdAt: now,
        updatedAt: now,
      })
      .returning();

    res.status(201).json({ success: true, data: created });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
}

export async function getContacts(req: Request, res: Response) {
  try {
    const list = await db.query.contactMessages.findMany({
      orderBy: [desc(contactMessages.createdAt)],
    });
    res.json({ success: true, data: list });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
}

export async function markAsRead(req: Request, res: Response) {
  try {
    const id = parseInt(String(req.params.id), 10);
    const [updated] = await db
      .update(contactMessages)
      .set({ isRead: 1, updatedAt: new Date().toISOString() })
      .where(eq(contactMessages.id, id))
      .returning();

    res.json({ success: true, data: updated });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
}

export async function subscribeNewsletter(req: Request, res: Response) {
  try {
    const { email } = req.body;
    if (!email) {
      return res.status(400).json({ success: false, error: "Email is required" });
    }

    const now = new Date().toISOString();
    await db
      .insert(subscribers)
      .values({
        email: email.toLowerCase().trim(),
        createdAt: now,
        updatedAt: now,
      })
      .onConflictDoNothing();

    res.json({ success: true, message: "Subscribed successfully" });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
}

export async function getSubscribers(req: Request, res: Response) {
  try {
    const list = await db.query.subscribers.findMany({
      orderBy: [desc(subscribers.createdAt)],
    });
    res.json({ success: true, data: list });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
}

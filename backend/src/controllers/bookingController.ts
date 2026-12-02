import { Request, Response } from "express";
import { eq, desc } from "drizzle-orm";
import { db } from "../db/index.js";
import { bookings } from "../db/schema.js";

export async function createBooking(req: Request, res: Response) {
  try {
    const name = (req.body.name || "").trim();
    const phone = (req.body.phone || "").trim();
    const email = req.body.email || null;
    const pkg = req.body.package || null;
    const serviceIds = req.body.serviceIds || [];
    const date = req.body.date || new Date().toISOString().split("T")[0];
    const time = req.body.time || "10:00 AM";
    const area = req.body.area || "Dubai";
    const address = req.body.address || req.body.area || "Dubai Residence (Confirmed via WhatsApp)";
    const notes = req.body.notes || null;

    if (!name || !phone) {
      return res.status(400).json({
        success: false,
        error: "Please provide both client name and phone number.",
      });
    }

    const now = new Date().toISOString();
    const [created] = await db
      .insert(bookings)
      .values({
        name,
        phone,
        email,
        serviceIds,
        package: pkg,
        date,
        time,
        area,
        address,
        notes,
        status: "new",
        createdAt: now,
        updatedAt: now,
      })
      .returning();

    // Prepare WhatsApp deep link
    const waText = encodeURIComponent(
      `*Two Fold Beauty — Booking Request #${created.id}*\n\n` +
      `👤 *Client:* ${created.name}\n` +
      `📞 *Phone:* ${created.phone}\n` +
      `📅 *Date:* ${created.date}\n` +
      `⏰ *Time:* ${created.time}\n` +
      `📍 *Location:* ${created.area} — ${created.address}\n\n` +
      `💄 *Package:* ${created.package || "Custom Services"}\n` +
      `📝 *Notes:* ${created.notes || "None"}`
    );
    const whatsappLink = `https://wa.me/971527605106?text=${waText}`;

    res.status(201).json({
      success: true,
      data: created,
      whatsappLink,
    });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
}

export async function getBookings(req: Request, res: Response) {
  try {
    const list = await db.query.bookings.findMany({
      orderBy: [desc(bookings.createdAt)],
    });
    res.json({ success: true, data: list });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
}

export async function updateBookingStatus(req: Request, res: Response) {
  try {
    const id = parseInt(String(req.params.id), 10);
    const { status } = req.body;

    const validStatuses = ["new", "contacted", "confirmed", "done", "cancelled"];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ success: false, error: "Invalid booking status" });
    }

    const [updated] = await db
      .update(bookings)
      .set({ status, updatedAt: new Date().toISOString() })
      .where(eq(bookings.id, id))
      .returning();

    if (!updated) {
      return res.status(404).json({ success: false, error: "Booking not found" });
    }

    res.json({ success: true, data: updated });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
}

export async function deleteBooking(req: Request, res: Response) {
  try {
    const id = parseInt(String(req.params.id), 10);
    await db.delete(bookings).where(eq(bookings.id, id));
    res.json({ success: true, message: "Booking removed" });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
}

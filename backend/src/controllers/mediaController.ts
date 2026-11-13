import { Request, Response } from "express";
import { eq, desc } from "drizzle-orm";
import path from "path";
import fs from "fs";
import { db } from "../db/index.js";
import { media } from "../db/schema.js";

export async function uploadMedia(req: Request, res: Response) {
  try {
    const files = req.files as Express.Multer.File[];
    const singleFile = req.file;

    const fileList = files && files.length > 0 ? files : singleFile ? [singleFile] : [];

    if (fileList.length === 0) {
      return res.status(400).json({ success: false, error: "No files uploaded." });
    }

    const now = new Date().toISOString();
    const insertedMedia = [];

    for (const f of fileList) {
      const isVideo = f.mimetype.startsWith("video/");
      const fileUrl = `/uploads/${f.filename}`;

      const [record] = await db
        .insert(media)
        .values({
          url: fileUrl,
          publicId: f.filename,
          type: isVideo ? "video" : "image",
          alt: f.originalname,
          folder: (req.body.folder as string) || "general",
          createdAt: now,
          updatedAt: now,
        })
        .returning();

      insertedMedia.push(record);
    }

    res.status(201).json({
      success: true,
      data: insertedMedia,
    });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
}

export async function getMediaList(req: Request, res: Response) {
  try {
    const list = await db.query.media.findMany({
      orderBy: [desc(media.createdAt)],
    });
    res.json({ success: true, data: list });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
}

export async function deleteMedia(req: Request, res: Response) {
  try {
    const id = parseInt(String(req.params.id), 10);
    const item = await db.query.media.findFirst({
      where: eq(media.id, id),
    });

    if (!item) {
      return res.status(404).json({ success: false, error: "Media not found" });
    }

    // Attempt to remove file from disk if local upload
    if (item.url.startsWith("/uploads/")) {
      const filePath = path.resolve(item.url.replace(/^\//, ""));
      if (fs.existsSync(filePath)) {
        try {
          fs.unlinkSync(filePath);
        } catch { }
      }
    }

    await db.delete(media).where(eq(media.id, id));
    res.json({ success: true, message: "Media deleted successfully" });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
}

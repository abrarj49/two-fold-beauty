import { NextRequest, NextResponse } from "next/server";
import { writeFile, mkdir } from "fs/promises";
import path from "path";

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const file = formData.get("file") as File | null;

    if (!file) {
      return NextResponse.json(
        { success: false, error: "No video file provided." },
        { status: 400 }
      );
    }

    const originalName = file.name || "reel.mp4";
    const ext = path.extname(originalName).toLowerCase() || ".mp4";
    const allowedExts = [".mp4", ".mov", ".webm", ".m4v"];

    if (!allowedExts.includes(ext)) {
      return NextResponse.json(
        { success: false, error: "Only MP4, MOV, M4V, or WEBM videos are supported." },
        { status: 400 }
      );
    }

    const safeBase = path
      .basename(originalName, ext)
      .replace(/[^a-zA-Z0-9_-]/g, "-")
      .slice(0, 40);
    const filename = `reel-${Date.now()}-${safeBase}${ext}`;
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // If running on Vercel serverless without external blob storage, return informative error
    if (process.env.VERCEL && !process.env.BLOB_READ_WRITE_TOKEN) {
      return NextResponse.json(
        {
          success: false,
          error:
            "Direct file write is disabled on Vercel serverless. Please upload from localhost or paste a direct MP4 link (or enable Vercel Blob).",
        },
        { status: 501 }
      );
    }

    // Save directly to public/media/reels so Next.js serves it instantly & includes it in deployments
    const uploadDir = path.join(process.cwd(), "public", "media", "reels");
    await mkdir(uploadDir, { recursive: true });
    const filePath = path.join(uploadDir, filename);
    await writeFile(filePath, buffer);

    return NextResponse.json({
      success: true,
      url: `/media/reels/${filename}`,
      filename,
      size: buffer.length,
    });
  } catch (err: any) {
    console.error("Video upload error:", err);
    return NextResponse.json(
      { success: false, error: err?.message || "Failed to upload video." },
      { status: 500 }
    );
  }
}

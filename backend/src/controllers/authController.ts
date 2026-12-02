import { Request, Response } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { eq } from "drizzle-orm";
import { db } from "../db/index.js";
import { admins } from "../db/schema.js";
import { config } from "../config/index.js";
import { AuthRequest } from "../middleware/auth.js";

export async function login(req: Request, res: Response) {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        error: "Email and password are required.",
      });
    }

    const admin = await db.query.admins.findFirst({
      where: eq(admins.email, email.toLowerCase().trim()),
    });

    if (!admin) {
      return res.status(401).json({
        success: false,
        error: "Invalid email or password.",
      });
    }

    const isMatch = await bcrypt.compare(password, admin.passwordHash);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        error: "Invalid email or password.",
      });
    }

    // Update last login
    await db
      .update(admins)
      .set({ lastLoginAt: new Date().toISOString() })
      .where(eq(admins.id, admin.id));

    // Sign JWT
    const token = jwt.sign(
      { id: admin.id, email: admin.email, role: admin.role },
      config.jwtSecret,
      { expiresIn: "7d" } as jwt.SignOptions
    );

    // Set httpOnly cookie
    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    });

    res.json({
      success: true,
      token,
      data: {
        token,
        user: {
          id: admin.id,
          email: admin.email,
          role: admin.role,
        },
      },
    });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
}

export async function logout(req: Request, res: Response) {
  res.clearCookie("token");
  res.json({ success: true, message: "Logged out successfully" });
}

export async function getMe(req: AuthRequest, res: Response) {
  if (!req.user) {
    return res.status(401).json({ success: false, error: "Unauthorized" });
  }

  const admin = await db.query.admins.findFirst({
    where: eq(admins.id, req.user.id),
    columns: {
      id: true,
      email: true,
      role: true,
      lastLoginAt: true,
    },
  });

  if (!admin) {
    return res.status(404).json({ success: false, error: "User not found" });
  }

  res.json({ success: true, data: admin });
}

export async function changePassword(req: AuthRequest, res: Response) {
  try {
    if (!req.user) {
      return res.status(401).json({ success: false, error: "Unauthorized" });
    }

    const { currentPassword, newPassword } = req.body;
    if (!currentPassword || !newPassword) {
      return res.status(400).json({
        success: false,
        error: "Current password and new password are required.",
      });
    }

    const admin = await db.query.admins.findFirst({
      where: eq(admins.id, req.user.id),
    });

    if (!admin) {
      return res.status(404).json({ success: false, error: "User not found" });
    }

    const isMatch = await bcrypt.compare(currentPassword, admin.passwordHash);
    if (!isMatch) {
      return res.status(400).json({
        success: false,
        error: "Current password is incorrect.",
      });
    }

    const salt = await bcrypt.genSalt(10);
    const newHash = await bcrypt.hash(newPassword, salt);

    await db
      .update(admins)
      .set({ passwordHash: newHash, updatedAt: new Date().toISOString() })
      .where(eq(admins.id, admin.id));

    res.json({ success: true, message: "Password updated successfully" });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
}

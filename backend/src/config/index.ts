import dotenv from "dotenv";
import path from "path";

dotenv.config();

export const config = {
  port: parseInt(process.env.PORT || "5000", 10),
  dbPath: process.env.DATABASE_PATH || "./data/twofold.db",
  jwtSecret: process.env.JWT_SECRET || "twofold_default_secret_key_change_in_production",
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || "7d",
  clientOrigin: process.env.CLIENT_ORIGIN || "http://localhost:3000",
  adminSeedEmail: process.env.ADMIN_SEED_EMAIL || "admin@twofoldbeauty.ae",
  adminSeedPassword: process.env.ADMIN_SEED_PASSWORD || "TwoFold@Dubai2026",
  uploadDir: path.resolve("uploads"),
};


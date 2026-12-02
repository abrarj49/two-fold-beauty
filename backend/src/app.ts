import express from "express";
import cors from "cors";
// @ts-ignore
import helmet from "helmet";
import cookieParser from "cookie-parser";
// @ts-ignore
import { rateLimit } from "express-rate-limit";
import path from "path";
import { config } from "./config/index.js";
import routes from "./routes/index.js";
import { errorHandler } from "./middleware/errorHandler.js";
import { initDatabase } from "./db/migrate.js";

// Initialize DB asynchronously (no top-level await so CommonJS loaders like LiteSpeed lsnode.js can require() this ESM graph)
export const dbReady = initDatabase().catch((err) => {
  console.warn("DB init warning:", err);
});

const app = express();

// Trust Hostinger reverse proxy (LiteSpeed) for accurate client IP & rate limiting
app.set("trust proxy", 1);

// Ensure DB initialization finishes before any route runs
app.use(async (_req, _res, next) => {
  await dbReady;
  next();
});

// Security Headers (compatible across CJS & ESM runtimes)
const helmetFn: any = typeof helmet === "function" ? helmet : (helmet as any)?.default;
if (typeof helmetFn === "function") {
  app.use(
    helmetFn({
      crossOriginResourcePolicy: { policy: "cross-origin" },
    })
  );
}

// CORS configuration
app.use(
  cors({
    origin: [
      config.clientOrigin,
      "http://localhost:3000",
      "http://127.0.0.1:3000",
      "https://adored-rosybrown-lapwing-52.hostingersite.com",
      "https://planetary-brown-rhinoceros-15.hostingersite.com",
      /\.hostingersite\.com$/,
      "https://twofold-salon.vercel.app",
      /\.vercel\.app$/,
    ],
    credentials: true,
  })
);

// Rate Limiter for public APIs (compatible across CJS & ESM runtimes)
const rateLimitFn: any = typeof rateLimit === "function" ? rateLimit : (rateLimit as any)?.default;
if (typeof rateLimitFn === "function") {
  const apiLimiter = rateLimitFn({
    windowMs: 15 * 60 * 1000, // 15 mins
    max: 300, // 300 requests per window
    message: { success: false, error: "Too many requests, please try again later." },
  });
  app.use("/api/", apiLimiter);
}

// Parsers
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));
app.use(cookieParser());

// Static file serving for uploads
app.use("/uploads", express.static(config.uploadDir));

// Root route (prevents default Express "Cannot GET /")
app.get("/", (req, res) => {
  res.json({
    success: true,
    service: "Two Fold Beauty Salon API",
    status: "running",
    frontend: "https://adored-rosybrown-lapwing-52.hostingersite.com",
    health: "/health",
    apiBase: "/api/v1",
  });
});

// Health check
app.get("/health", (req, res) => {
  res.json({ status: "healthy", timestamp: new Date().toISOString() });
});

// Mount API v1
app.use("/api/v1", routes);

// Global Error Handler
app.use(errorHandler);

export default app;


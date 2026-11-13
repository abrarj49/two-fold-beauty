import { Router } from "express";
import { requireAuth } from "../middleware/auth.js";
import { upload } from "../middleware/upload.js";

// Controllers
import * as authCtrl from "../controllers/authController.js";
import * as catCtrl from "../controllers/categoryController.js";
import * as svcCtrl from "../controllers/serviceController.js";
import * as pkgCtrl from "../controllers/packageController.js";
import * as reelCtrl from "../controllers/reelController.js";
import * as galCtrl from "../controllers/galleryController.js";
import * as testCtrl from "../controllers/testimonialController.js";
import * as bookCtrl from "../controllers/bookingController.js";
import * as contCtrl from "../controllers/contactController.js";
import * as settCtrl from "../controllers/settingsController.js";
import * as medCtrl from "../controllers/mediaController.js";

const router = Router();

// ─── 1. Authentication ──────────────────────────────────────────────────
router.post("/auth/login", authCtrl.login);
router.post("/auth/logout", authCtrl.logout);
router.get("/auth/me", requireAuth, authCtrl.getMe);
router.patch("/auth/password", requireAuth, authCtrl.changePassword);

// ─── 2. Categories ──────────────────────────────────────────────────────
router.get("/categories", catCtrl.getAllCategories);
router.get("/categories/:slug", catCtrl.getCategoryBySlug);
router.post("/categories", requireAuth, catCtrl.createCategory);
router.put("/categories/:id", requireAuth, catCtrl.updateCategory);
router.delete("/categories/:id", requireAuth, catCtrl.deleteCategory);
router.patch("/categories/reorder", requireAuth, catCtrl.reorderCategories);

// ─── 3. Services ────────────────────────────────────────────────────────
router.get("/services", svcCtrl.getAllServices);
router.get("/services/:slug", svcCtrl.getServiceBySlug);
router.post("/services", requireAuth, svcCtrl.createService);
router.put("/services/:id", requireAuth, svcCtrl.updateService);
router.delete("/services/:id", requireAuth, svcCtrl.deleteService);
router.patch("/services/reorder", requireAuth, svcCtrl.reorderServices);

// ─── 4. Packages ────────────────────────────────────────────────────────
router.get("/packages", pkgCtrl.getAllPackages);
router.post("/packages", requireAuth, pkgCtrl.createPackage);
router.put("/packages/:id", requireAuth, pkgCtrl.updatePackage);
router.delete("/packages/:id", requireAuth, pkgCtrl.deletePackage);

// ─── 5. Reels ───────────────────────────────────────────────────────────
router.get("/reels", reelCtrl.getAllReels);
router.post("/reels", requireAuth, reelCtrl.createReel);
router.put("/reels/:id", requireAuth, reelCtrl.updateReel);
router.delete("/reels/:id", requireAuth, reelCtrl.deleteReel);

// ─── 6. Gallery ─────────────────────────────────────────────────────────
router.get("/gallery", galCtrl.getAllGallery);
router.post("/gallery", requireAuth, galCtrl.createGalleryItem);
router.delete("/gallery/:id", requireAuth, galCtrl.deleteGalleryItem);

// ─── 7. Testimonials ────────────────────────────────────────────────────
router.get("/testimonials", testCtrl.getAllTestimonials);
router.post("/testimonials", requireAuth, testCtrl.createTestimonial);
router.put("/testimonials/:id", requireAuth, testCtrl.updateTestimonial);
router.delete("/testimonials/:id", requireAuth, testCtrl.deleteTestimonial);

// ─── 8. Bookings ────────────────────────────────────────────────────────
router.post("/bookings", bookCtrl.createBooking); // Public
router.get("/bookings", requireAuth, bookCtrl.getBookings); // Admin
router.patch("/bookings/:id/status", requireAuth, bookCtrl.updateBookingStatus); // Admin
router.delete("/bookings/:id", requireAuth, bookCtrl.deleteBooking); // Admin

// ─── 9. Contact & Newsletter ────────────────────────────────────────────
router.post("/contact", contCtrl.createContact); // Public
router.get("/contact", requireAuth, contCtrl.getContacts); // Admin
router.patch("/contact/:id/read", requireAuth, contCtrl.markAsRead); // Admin
router.post("/newsletter", contCtrl.subscribeNewsletter); // Public
router.get("/newsletter", requireAuth, contCtrl.getSubscribers); // Admin

// ─── 10. Site Settings ──────────────────────────────────────────────────
router.get("/settings", settCtrl.getSettings); // Public
router.put("/settings", requireAuth, settCtrl.updateSettings); // Admin

// ─── 11. Media Upload & Library ─────────────────────────────────────────
router.post("/media/upload", requireAuth, upload.array("files", 10), medCtrl.uploadMedia);
router.get("/media", requireAuth, medCtrl.getMediaList);
router.delete("/media/:id", requireAuth, medCtrl.deleteMedia);

export default router;


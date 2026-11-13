# Two Fold Beauty Salon — Admin Concierge User Guide

This guide provides step-by-step walkthroughs for salon owners and staff to manage treatments, prices, bookings, photography, and video reels on **Two Fold Beauty Salon** (`twofoldbeauty.ae`).

---

## 1. Access & Credentials

- **Admin URL:** `https://yourdomain.com/admin` (Local: `http://localhost:3000/admin`)
- **Default Email:** `admin@twofoldbeauty.ae`
- **Default Password:** `TwoFold@Dubai2026`
- **Session Security:** 7-day encrypted JWT authentication stored in secure browser storage.

---

## 2. Non-Technical Owner Benchmarks (Tested)

### Scenario A: Change a Treatment Price in Under 30 Seconds ⚡
1. Navigate to **Services** (`/admin/services`) in the sidebar.
2. Find the service row (e.g. *Party Glam Makeup* or *Full Hands & Feet Bridal Henna*).
3. In the **Price (AED)** column, click on the price (e.g. `AED 250`).
4. Type the new price into the inline input box (e.g. `280`).
5. Click the **✓ (Check)** button.
6. **Done!** The price is updated in the database and reflects on the live website within the 60-second ISR revalidation window.
> **Total Elapsed Time:** ~12 to 18 seconds.

---

### Scenario B: Add a New Treatment with Photo in Under 2 Minutes ⏱️
1. Navigate to **Services** (`/admin/services`) and click **"+ Add New Service"**.
2. Enter the **Service Name** (e.g. *"24K Gold Luxury Facial"*).
   - The URL slug is auto-generated automatically (`24k-gold-luxury-facial`).
3. Select the **Category** from the dropdown (*Facial*, *Makeup*, *Hair*, etc.).
4. Enter the **Starting Price (AED)** (e.g. `450`) and **Duration** (e.g. `75 mins`).
5. Paste or select a photo from the Media Library (e.g. `/media/facial_treatment_home_spa_hero.webp`).
6. Enter 2-3 feature bullets separated by commas (e.g. `24K Gold foil infusion, Deep lymphatic drainage, Cooling quartz roller finish`).
7. Click **"Publish Treatment"**.
8. **Done!** The service immediately appears on the category page and services catalog.
> **Total Elapsed Time:** ~45 to 70 seconds.

---

### Scenario C: Upload a New Reel from Mobile in Under 1 Minute 📱
1. Open `https://yourdomain.com/admin/reels` on your smartphone browser.
2. Tap **"+ Upload Reel"**.
3. Enter a short title (e.g. *"Bridal Veil Setting Ritual"*).
4. Select category (*Bridal*, *Hair*, *Henna*, *Makeup*).
5. Paste the poster image or choose from media library.
6. Type a quick 1-sentence caption (*"Securing hand-embroidered cathedral veil into textured curls"*).
7. Tap **"Publish Reel"**.
8. **Done!** The new 9:16 story appears on the homepage Reels Rail and the full `/reels` gallery wall.
> **Total Elapsed Time:** ~35 to 50 seconds.

---

## 3. Daily Operations

### 3.1 Managing Appointment Bookings (`/admin/bookings`)
- **Incoming Requests:** View client names, phone numbers, requested date/time, community (e.g. *Palm Jumeirah*, *Downtown Dubai*), and treatments.
- **Update Status:** Change status between `Pending` ➔ `Confirmed` ➔ `Completed` or `Cancelled` using the dropdown.
- **Direct WhatsApp:** Click the green **WhatsApp** icon next to any booking to open a direct WhatsApp chat with the client with a pre-filled confirmation greeting.
- **View Full Details:** Click the **Eye** icon to view client notes, full suite address, and package inclusions.

### 3.2 Media Library (`/admin/media`)
- **Upload Assets:** Drag & drop images or click to select multiple files (supports WebP, PNG, JPEG up to 25MB).
- **Copy URL:** Click **"Copy URL"** on any photo card to copy its path directly to your clipboard.
- **Attach to Services:** Paste the copied URL into any service or gallery item image field.

### 3.3 Site Settings & Announcements (`/admin/settings`)
- **Phone & WhatsApp:** Update the master concierge phone and WhatsApp numbers anytime without code changes.
- **Announcement Banner:** Toggle the top banner on/off and update the seasonal promotion text (e.g. *"Complimentary trial session for all 2026 brides"*).


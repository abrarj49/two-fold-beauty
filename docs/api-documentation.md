# Two Fold Beauty Salon — REST API Documentation

- **Base URL:** `http://localhost:5000/api/v1`
- **Database:** SQLite (`backend/data/twofold.db`) with WAL mode
- **ORM:** Drizzle ORM

---

## 1. Authentication

### Admin Login
- **Endpoint:** `POST /auth/login`
- **Body:**
  ```json
  {
    "email": "admin@twofoldbeauty.ae",
    "password": "TwoFold@Dubai2026"
  }
  ```
- **Response:**
  ```json
  {
    "success": true,
    "data": {
      "token": "<JWT_TOKEN>",
      "user": { "id": 1, "email": "admin@twofoldbeauty.ae", "role": "owner" }
    }
  }
  ```
  *(Also sets httpOnly cookie `token`)*

### Admin Logout
- **Endpoint:** `POST /auth/logout`

### Get Current User Profile
- **Endpoint:** `GET /auth/me`
- **Headers:** `Authorization: Bearer <token>` or Cookie

---

## 2. Public Endpoints

| Method | Route | Description |
|---|---|---|
| `GET` | `/settings` | Returns brand identity, contact, social, and hero configuration |
| `GET` | `/categories` | List all 7 categories sorted by order |
| `GET` | `/categories/:slug` | Category details with all sub-services |
| `GET` | `/services` | List all services (supports `?category=slug`) |
| `GET` | `/services/:slug` | Service details by unique slug |
| `GET` | `/packages` | List all 4 curated beauty bundles |
| `GET` | `/reels` | List all video / motion tiles |
| `GET` | `/gallery` | List 20 portfolio images |
| `GET` | `/testimonials` | List client reviews |
| `POST` | `/bookings` | Submit booking request & receive pre-filled WhatsApp link |
| `POST` | `/contact` | Submit contact message |
| `POST` | `/newsletter` | Subscribe email to beauty notes |

---

## 3. Admin Protected Endpoints (JWT Required)

| Method | Route | Description |
|---|---|---|
| `POST` | `/categories` | Create new category |
| `PUT` | `/categories/:id` | Update category details |
| `DELETE` | `/categories/:id` | Delete category |
| `PATCH` | `/categories/reorder` | Bulk reorder category IDs |
| `POST` | `/services` | Create new service |
| `PUT` | `/services/:id` | Update service name, pricing, description |
| `DELETE` | `/services/:id` | Delete service |
| `PATCH` | `/services/reorder` | Bulk reorder service IDs |
| `POST` | `/packages` | Create package |
| `PUT` | `/packages/:id` | Update package |
| `DELETE` | `/packages/:id` | Delete package |
| `POST` | `/reels` | Add new video / reel entry |
| `PUT` | `/reels/:id` | Update reel |
| `DELETE` | `/reels/:id` | Delete reel |
| `POST` | `/gallery` | Add portfolio photo |
| `DELETE` | `/gallery/:id` | Delete portfolio photo |
| `GET` | `/bookings` | List all client booking requests |
| `PATCH` | `/bookings/:id/status` | Update status (`new`, `contacted`, `confirmed`, `done`, `cancelled`) |
| `DELETE` | `/bookings/:id` | Remove booking record |
| `GET` | `/contact` | List all customer inquiries |
| `PATCH` | `/contact/:id/read` | Mark message as read |
| `PUT` | `/settings` | Update site settings singleton |
| `POST` | `/media/upload` | Multipart file upload (images up to 10MB, videos up to 100MB) |
| `GET` | `/media` | Browse uploaded media assets |
| `DELETE` | `/media/:id` | Delete media asset and file from disk |

---

## 4. Default Seed Admin Credentials
- **Email:** `admin@twofoldbeauty.ae`
- **Password:** `TwoFold@Dubai2026`


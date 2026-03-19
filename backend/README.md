# KhmerGo Backend API

> REST API for the KhmerGo Cambodia tourism app — built with **Node.js + Express + MySQL**.

---

## Prerequisites

- Node.js >= 18.x
- npm >= 9.x
- MySQL >= 8.0

---

## Installation

```bash
# 1. Navigate to the backend directory
cd backend

# 2. Install dependencies
npm install

# 3. Copy environment variables
cp .env.example .env

# 4. Edit .env with your MySQL credentials and JWT secret

# 5. Set up the database
mysql -u root -p < database/schema.sql

# 6. (Optional) Seed with sample data
mysql -u root -p khmergo_db < database/seeders/001_seed_users.sql
mysql -u root -p khmergo_db < database/seeders/002_seed_destinations.sql
mysql -u root -p khmergo_db < database/seeders/003_seed_tours.sql
mysql -u root -p khmergo_db < database/seeders/004_seed_hotels.sql
mysql -u root -p khmergo_db < database/seeders/005_seed_restaurants.sql
mysql -u root -p khmergo_db < database/seeders/006_seed_reviews.sql
```

---

## Running the Server

```bash
# Development (with hot reload)
npm run dev

# Production
npm start
```

The API will be available at `http://localhost:3000`.

Health check: `GET /health`

---

## Environment Variables

| Variable        | Description                          | Default                       |
|-----------------|--------------------------------------|-------------------------------|
| `PORT`          | Server port                          | `3000`                        |
| `NODE_ENV`      | Environment mode                     | `development`                 |
| `DB_HOST`       | MySQL host                           | `localhost`                   |
| `DB_PORT`       | MySQL port                           | `3306`                        |
| `DB_USER`       | MySQL user                           | `khmergo`                     |
| `DB_PASSWORD`   | MySQL password                       | `khmergo123`                  |
| `DB_NAME`       | MySQL database name                  | `khmergo_db`                  |
| `JWT_SECRET`    | JWT signing secret                   | *(change in production!)*     |
| `JWT_EXPIRES_IN`| JWT token expiry                     | `7d`                          |

---

## Database Setup

```sql
-- Create user and grant privileges
CREATE USER 'khmergo'@'localhost' IDENTIFIED BY 'khmergo123';
GRANT ALL PRIVILEGES ON khmergo_db.* TO 'khmergo'@'localhost';
FLUSH PRIVILEGES;

-- Then run schema
SOURCE database/schema.sql;
```

---

## API Endpoints

### Auth (`/api/v1/auth`)

| Method | Path              | Auth     | Description                     |
|--------|-------------------|----------|---------------------------------|
| POST   | `/register`       | Public   | Register a new user             |
| POST   | `/login`          | Public   | Login and receive JWT token     |
| POST   | `/logout`         | Public   | Logout (stateless)              |
| GET    | `/me`             | Required | Get current authenticated user  |

### Users (`/api/v1/users`)

| Method | Path    | Auth       | Description                        |
|--------|---------|------------|------------------------------------|
| GET    | `/`     | Admin only | List all users (paginated)         |
| GET    | `/:id`  | Required   | Get user by ID (admin or own)      |
| PUT    | `/:id`  | Required   | Update own profile                 |
| DELETE | `/:id`  | Admin only | Soft delete user                   |

### Destinations (`/api/v1/destinations`)

| Method | Path    | Auth       | Description                                    |
|--------|---------|------------|------------------------------------------------|
| GET    | `/`     | Public     | List all (paginated, `?category=`, `?page=`, `?limit=`) |
| GET    | `/:id`  | Public     | Get destination with average rating            |
| POST   | `/`     | Admin only | Create destination                             |
| PUT    | `/:id`  | Admin only | Update destination                             |
| DELETE | `/:id`  | Admin only | Delete destination                             |

### Tours (`/api/v1/tours`)

| Method | Path    | Auth       | Description                    |
|--------|---------|------------|--------------------------------|
| GET    | `/`     | Public     | List all (paginated)           |
| GET    | `/:id`  | Public     | Get tour detail                |
| POST   | `/`     | Admin only | Create tour                    |
| PUT    | `/:id`  | Admin only | Update tour                    |
| DELETE | `/:id`  | Admin only | Delete tour                    |

### Hotels (`/api/v1/hotels`)

| Method | Path    | Auth       | Description                            |
|--------|---------|------------|----------------------------------------|
| GET    | `/`     | Public     | List all (paginated, `?province=`)     |
| GET    | `/:id`  | Public     | Get hotel detail                       |
| POST   | `/`     | Admin only | Create hotel                           |
| PUT    | `/:id`  | Admin only | Update hotel                           |
| DELETE | `/:id`  | Admin only | Delete hotel                           |

### Restaurants (`/api/v1/restaurants`)

| Method | Path    | Auth       | Description                            |
|--------|---------|------------|----------------------------------------|
| GET    | `/`     | Public     | List all (paginated, `?province=`)     |
| GET    | `/:id`  | Public     | Get restaurant detail                  |
| POST   | `/`     | Admin only | Create restaurant                      |
| PUT    | `/:id`  | Admin only | Update restaurant                      |
| DELETE | `/:id`  | Admin only | Delete restaurant                      |

### Bookings (`/api/v1/bookings`)

| Method | Path           | Auth       | Description                                     |
|--------|----------------|------------|-------------------------------------------------|
| GET    | `/`            | Required   | List own bookings (paginated)                   |
| GET    | `/:id`         | Required   | Get single booking (own only)                   |
| POST   | `/`            | Required   | Create booking                                  |
| PUT    | `/:id/status`  | Admin only | Update booking status                           |
| DELETE | `/:id`         | Required   | Cancel booking (only if status is `pending`)    |

### Favorites (`/api/v1/favorites`)

| Method | Path    | Auth     | Description                        |
|--------|---------|----------|------------------------------------|
| GET    | `/`     | Required | List own favorites                 |
| POST   | `/`     | Required | Add favorite                       |
| DELETE | `/:id`  | Required | Remove favorite (own only)         |

### Reviews (`/api/v1/reviews`)

| Method | Path    | Auth     | Description                                           |
|--------|---------|----------|-------------------------------------------------------|
| GET    | `/`     | Public   | Get reviews (`?type=destination&ref_id=1`)            |
| POST   | `/`     | Required | Create review (one per user per item)                 |
| PUT    | `/:id`  | Required | Update own review                                     |
| DELETE | `/:id`  | Required | Delete own review                                     |

---

## Seed Credentials

| Email                 | Password    | Role  |
|-----------------------|-------------|-------|
| admin@khmergo.com     | Admin@1234  | admin |
| user1@khmergo.com     | User@1234   | user  |
| user2@khmergo.com     | User@1234   | user  |

> **Note:** The seed file contains bcrypt hash placeholders. Run the following to generate real hashes:
> ```js
> const bcrypt = require('bcryptjs');
> console.log(await bcrypt.hash('Admin@1234', 12));
> ```

---

## Project Structure

```
backend/
├── src/
│   ├── config/          # Database pool and env config
│   ├── core/
│   │   ├── errors/      # AppError class
│   │   ├── middlewares/ # auth, error, validate, rateLimiter
│   │   └── utils/       # response helpers, jwt utils
│   ├── modules/
│   │   ├── auth/
│   │   ├── users/
│   │   ├── destinations/
│   │   ├── tours/
│   │   ├── hotels/
│   │   ├── restaurants/
│   │   ├── bookings/
│   │   ├── favorites/
│   │   └── reviews/
│   ├── app.js
│   └── server.js
├── database/
│   ├── schema.sql
│   ├── migrations/
│   └── seeders/
├── .env.example
└── package.json
```

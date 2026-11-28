# Food and Beverage Inventory and Expiration Monitoring System

Backend prototype for **ITEC 116: Systems Integration and Architecture 2**. It manages food and
beverage stock and tracks expiration dates, so expired products are detected and near-expiration
products raise alerts before they are wasted.

## Tech Stack

- **Framework:** NestJS
- **ORM:** TypeORM
- **Database:** MySQL
- **Authentication:** JWT (Passport), passwords hashed with bcrypt
- **API testing:** Postman
- **Version control:** Git and GitHub

## Features

- Login with JWT, protected routes, and role-based access (admin, manager, staff)
- Categories, suppliers, and products
- Stock batches with expiration dates
- Expired-batch detection (`?expiration=expired`) and near-expiration alerts (`?expiresWithinDays=7`)
- Low-stock detection (`/products?lowStock=true`)
- Expiration alert records with an optional email notification
- Input validation, a standard error format, pagination, and rate limiting

## Project Structure

```
src/
  auth/               login (POST /tokens), JWT strategy and guard
  users/              accounts and roles
  categories/         product categories
  suppliers/          suppliers
  products/           products, search, low stock
  batches/            stock batches and expiration filters
  expiration-alerts/  alert records + email notification
  common/             error filter, validation, role guard, pagination, mail
  seed.ts             demo accounts and sample data
postman/              exported Postman collection
```

## Run Locally

**1. Requirements:** Node.js 18 or newer, MySQL (or XAMPP), npm.

**2. Install**

```bash
npm install
```

**3. Environment variables.** Copy `.env.example` to `.env` and fill in your own values
(MySQL password, a long random `JWT_SECRET`, and a `SEED_PASSWORD`).

```bash
cp .env.example .env
```

**4. Create the database** (empty; the tables are created automatically on the first run).

```sql
CREATE DATABASE fnb_inventory_db;
```

**5. Start the server**

```bash
npm run start:dev
```

The API is at `http://localhost:3000/api/v1`.

**6. Add demo data (optional but recommended).** In a second terminal:

```bash
npm run seed
```

This creates three accounts (`admin@fnb.com`, `manager@fnb.com`, `staff@fnb.com`, all using the
`SEED_PASSWORD` from your `.env`) and sample categories, suppliers, products, and batches.

## Roles

| Role    | Can do                                                                                                |
| ------- | ----------------------------------------------------------------------------------------------------- |
| staff   | Read everything, record and update batches                                                            |
| manager | Everything staff can, plus create/update categories, suppliers, products; delete batches; send alerts |
| admin   | Everything, including managing users and deleting records                                             |

Anyone can register (`POST /users`), but the new account is always `staff`. An admin changes
roles with `PATCH /users/{id}`.

## API Overview (35 endpoints, base path `/api/v1`)

| #            | Resource             | Endpoints                                                                                                                                     |
| ------------ | -------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| 1, 3-7       | `/users`             | `POST` register, `GET /me`, `GET`, `GET /{id}`, `PATCH /{id}`, `DELETE /{id}`                                                                 |
| 2            | `/tokens`            | `POST` log in and receive a JWT                                                                                                               |
| 8-12         | `/categories`        | `GET`, `GET /{id}`, `POST`, `PATCH /{id}`, `DELETE /{id}`                                                                                     |
| 13-17        | `/suppliers`         | `GET`, `GET /{id}`, `POST`, `PATCH /{id}`, `DELETE /{id}`                                                                                     |
| 18-23, 27    | `/products`          | `GET` (`?search=`, `?categoryId=`, `?supplierId=`, `?lowStock=true`), `GET /{id}`, `POST`, `PATCH /{id}`, `DELETE /{id}`, `GET /{id}/batches` |
| 24-26, 28-31 | `/batches`           | `GET` (`?status=`, `?productId=`, `?expiration=expired`, `?expiresWithinDays=7`), `GET /{id}`, `POST`, `PATCH /{id}`, `DELETE /{id}`          |
| 32-35        | `/expiration-alerts` | `GET` (`?alertType=`), `GET /{id}`, `POST`, `DELETE /{id}`                                                                                    |

All list endpoints accept `page` and `limit` and return `{ data, page, limit, total }`.
Every route except `POST /users` and `POST /tokens` needs the header `Authorization: Bearer <token>`.

Errors always use the same format:

```json
{
  "success": false,
  "statusCode": 404,
  "message": "Product not found.",
  "errors": ["No product exists with ID 99."],
  "timestamp": "2026-10-23T09:30:00Z"
}
```

## Testing with Postman

1. Import `postman/FnB-Inventory-API.postman_collection.json`.
2. Set the collection variable `password` to your `SEED_PASSWORD`.
3. Run the folders in order (1 to 9). Each request has tests for the status code and response shape.

## Security Measures

- Passwords are hashed with bcrypt and never returned in responses
- JWT authentication (1 day expiry); the user is re-checked in the database on every request
- Role-based access control on every protected route
- Input validation (unknown fields are rejected) and parameterized queries (TypeORM)
- Rate limiting: 5 login attempts per minute per IP, 100 requests per minute in general
- Secrets live in `.env`, which is not committed

## Email Notifications (optional)

Set `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, and `MAIL_FROM` in `.env` (Mailtrap or Gmail
SMTP work). Without them, alerts are still saved and `emailSent` stays `false`.

## Notes

- `synchronize: true` creates the tables from the entities during development. Table and column
  names follow the Laboratory 04 Data Dictionary.
- The Data Dictionary CHECK rules (for example, quantity at least 0, and expiration date not earlier
  than the received date) are enforced by input validation in the API.

## Author

Individual project for ITEC 116, Systems Integration and Architecture 2.

## Database

The exported MySQL database (tables and sample data) is in `database/fnb_inventory_db.sql`.
To import it, create an empty database and import the file with phpMyAdmin (Import tab),
or run: `mysql -u root -p fnb_inventory_db < database/fnb_inventory_db.sql`

## Documentation

The full technical documentation (PDF) is in the `docs/` folder.

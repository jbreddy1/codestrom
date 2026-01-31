# Database setup (Supabase)

## New project

1. In [Supabase Dashboard](https://supabase.com/dashboard), open your project → **SQL Editor**.
2. Copy the contents of **`schema.sql`** and run it.

## Existing project

- **Users table without password_hash:** Run **`migrations/001_add_password_hash_to_users.sql`**.
- **Events table without is_paid/price:** Run **`migrations/002_add_event_paid_price.sql`**.

Then restart your backend.

## Sample data (optional)

To add sample clubs and upcoming events (paid and unpaid):

1. Run **`schema.sql`** (or ensure clubs and events tables exist).
2. Run **`seed_sample_data.sql`** in the SQL Editor once.

All data is stored in Supabase and persists—students and coordinators see the same data wherever they log in.

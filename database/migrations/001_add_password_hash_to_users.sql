-- Run this in Supabase SQL Editor if your users table already exists without password_hash.
-- (New setups: use schema.sql which already includes password_hash.)

ALTER TABLE users ADD COLUMN IF NOT EXISTS password_hash TEXT;

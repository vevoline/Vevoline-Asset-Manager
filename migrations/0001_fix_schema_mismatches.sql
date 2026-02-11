-- Migration to fix schema mismatches between TypeScript schema and actual database
-- This will resolve all the "column does not exist" errors

-- 1. Fix employee_salaries table - add missing 'amount' column
ALTER TABLE "employee_salaries" 
ADD COLUMN IF NOT EXISTS "amount" integer NOT NULL DEFAULT 0;

-- 2. Fix leads table - add missing 'updated_at' column
ALTER TABLE "leads" 
ADD COLUMN IF NOT EXISTS "updated_at" timestamp DEFAULT now();

-- 3. Fix clients table - add missing 'updated_at' column  
ALTER TABLE "clients" 
ADD COLUMN IF NOT EXISTS "updated_at" timestamp DEFAULT now();

-- 4. Fix payroll_payments table - add missing 'period' column
ALTER TABLE "payroll_payments" 
ADD COLUMN IF NOT EXISTS "period" text;

ALTER TABLE "payroll_payments"
ADD COLUMN IF NOT EXISTS "status" text DEFAULT 'paid';

-- 5. Fix users table - add missing 'avatar' column
ALTER TABLE "users" 
ADD COLUMN IF NOT EXISTS "avatar" text;

-- 6. Fix users table - add missing 'updated_at' column
ALTER TABLE "users" 
ADD COLUMN IF NOT EXISTS "updated_at" timestamp DEFAULT now();

-- 7. Fix client_users table - add missing 'updated_at' column
ALTER TABLE "client_users" 
ADD COLUMN IF NOT EXISTS "updated_at" timestamp DEFAULT now();

-- 8. Add any other missing updated_at columns from schema
ALTER TABLE "employee_salaries" 
ADD COLUMN IF NOT EXISTS "updated_at" timestamp DEFAULT now();

ALTER TABLE "goals"
ADD COLUMN IF NOT EXISTS "created_at" timestamp DEFAULT now();

ALTER TABLE "goals"
ADD COLUMN IF NOT EXISTS "updated_at" timestamp DEFAULT now();

-- Update existing data where new columns might be null
UPDATE "leads" SET "updated_at" = "created_at" WHERE "updated_at" IS NULL;
UPDATE "clients" SET "updated_at" = "created_at" WHERE "updated_at" IS NULL;
UPDATE "users" SET "updated_at" = "created_at" WHERE "updated_at" IS NULL;
UPDATE "client_users" SET "updated_at" = "created_at" WHERE "updated_at" IS NULL;

UPDATE "goals" SET "created_at" = now() WHERE "created_at" IS NULL;
UPDATE "goals" SET "updated_at" = "created_at" WHERE "updated_at" IS NULL;

UPDATE "payroll_payments" SET "status" = 'paid' WHERE "status" IS NULL;

-- For employee_salaries, set amount based on monthly_salary if available
UPDATE "employee_salaries" 
SET "amount" = "monthly_salary" 
WHERE "amount" = 0 AND "monthly_salary" IS NOT NULL;

-- Commit the changes
COMMENT ON COLUMN "employee_salaries"."amount" IS 'Added to fix schema mismatch - was missing from database';
COMMENT ON COLUMN "leads"."updated_at" IS 'Added to fix schema mismatch - was missing from database';
COMMENT ON COLUMN "clients"."updated_at" IS 'Added to fix schema mismatch - was missing from database';

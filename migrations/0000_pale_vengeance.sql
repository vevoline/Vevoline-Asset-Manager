CREATE TABLE IF NOT EXISTS "calendar_events" (
	"id" varchar PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"source" text DEFAULT 'manual' NOT NULL,
	"event_type" text DEFAULT 'manual' NOT NULL,
	"title_ar" text,
	"title_en" text,
	"date" text NOT NULL,
	"time" text,
	"status" text DEFAULT 'upcoming' NOT NULL,
	"priority" text DEFAULT 'medium',
	"client_id" text,
	"service_id" text,
	"employee_id" text,
	"sales_id" text,
	"notes" text,
	"reminder_days" text,
	"created_at" timestamp DEFAULT now(),
	"updated_at" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "client_payments" (
	"id" varchar PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"client_id" text NOT NULL,
	"service_id" text,
	"amount" integer NOT NULL,
	"currency" text NOT NULL,
	"payment_date" text NOT NULL,
	"month" integer NOT NULL,
	"year" integer NOT NULL,
	"payment_method" text,
	"notes" text,
	"created_at" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "client_services" (
	"id" varchar PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"client_id" text NOT NULL,
	"main_package_id" text NOT NULL,
	"sub_package_id" text,
	"service_name" text NOT NULL,
	"service_name_en" text,
	"start_date" text NOT NULL,
	"end_date" text,
	"status" text DEFAULT 'not_started' NOT NULL,
	"price" integer,
	"currency" text,
	"sales_employee_id" text,
	"execution_employee_ids" text[],
	"notes" text,
	"completed_at" timestamp,
	"created_at" timestamp DEFAULT now(),
	"updated_at" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "client_users" (
	"id" varchar PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"email" text NOT NULL,
	"password" text NOT NULL,
	"client_id" varchar NOT NULL,
	"client_name" text NOT NULL,
	"client_name_en" text,
	"is_active" boolean DEFAULT true NOT NULL,
	"created_at" timestamp DEFAULT now(),
	"last_login" timestamp,
	CONSTRAINT "client_users_email_unique" UNIQUE("email")
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "clients" (
	"id" varchar PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"name" text NOT NULL,
	"email" text,
	"phone" text,
	"company" text,
	"country" text,
	"source" text,
	"status" text DEFAULT 'active' NOT NULL,
	"notes" text,
	"created_at" timestamp DEFAULT now(),
	"converted_from_lead_id" text,
	"owner_id" text,
	"acquired_by_id" text,
	"sales_owner_id" text,
	"assigned_manager_id" text,
	"sales_owners" text[],
	"assigned_staff" text[],
	"completed_date" timestamp
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "employee_salaries" (
	"id" varchar PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"employee_id" text NOT NULL,
	"pay_type" text DEFAULT 'monthly' NOT NULL,
	"monthly_salary" integer,
	"project_rate" integer,
	"currency" text DEFAULT 'TRY' NOT NULL,
	"is_active" boolean DEFAULT true NOT NULL,
	"created_at" timestamp DEFAULT now(),
	"updated_at" timestamp DEFAULT now(),
	CONSTRAINT "employee_salaries_employee_id_unique" UNIQUE("employee_id")
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "exchange_rates" (
	"id" varchar PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"base" text DEFAULT 'USD' NOT NULL,
	"date" text NOT NULL,
	"rates" text NOT NULL,
	"fetched_at" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "goals" (
	"id" varchar PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"name" text NOT NULL,
	"type" text NOT NULL,
	"month" integer NOT NULL,
	"year" integer NOT NULL,
	"target" integer NOT NULL,
	"current" integer DEFAULT 0,
	"currency" text,
	"icon" text,
	"notes" text,
	"status" text DEFAULT 'not_started' NOT NULL,
	"responsible_person" text,
	"country" text
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "invitations" (
	"id" varchar PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"email" text NOT NULL,
	"token" text NOT NULL,
	"name" text NOT NULL,
	"name_en" text,
	"role" text DEFAULT 'employee' NOT NULL,
	"department" text,
	"employee_id" text,
	"expires_at" timestamp NOT NULL,
	"used_at" timestamp,
	"created_at" timestamp DEFAULT now(),
	CONSTRAINT "invitations_token_unique" UNIQUE("token")
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "leads" (
	"id" varchar PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"name" text NOT NULL,
	"email" text,
	"phone" text,
	"company" text,
	"country" text,
	"source" text,
	"stage" text NOT NULL,
	"deal_value" integer,
	"deal_currency" text,
	"notes" text,
	"negotiator_id" text,
	"created_at" timestamp DEFAULT now(),
	"was_confirmed_client" boolean DEFAULT false,
	"converted_from_client_id" text
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "notifications" (
	"id" varchar PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"type" text NOT NULL,
	"title_ar" text NOT NULL,
	"title_en" text NOT NULL,
	"message_ar" text,
	"message_en" text,
	"date" text NOT NULL,
	"status" text DEFAULT 'unread' NOT NULL,
	"severity" text DEFAULT 'info' NOT NULL,
	"client_id" text,
	"service_id" text,
	"employee_id" text,
	"event_id" text,
	"user_id" text,
	"snoozed_until" text,
	"created_at" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "password_resets" (
	"id" varchar PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"email" text NOT NULL,
	"token" text NOT NULL,
	"expires_at" timestamp NOT NULL,
	"used_at" timestamp,
	"created_at" timestamp DEFAULT now(),
	CONSTRAINT "password_resets_token_unique" UNIQUE("token")
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "payroll_payments" (
	"id" varchar PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"employee_id" text NOT NULL,
	"amount" integer NOT NULL,
	"currency" text NOT NULL,
	"payment_date" text NOT NULL,
	"month" integer NOT NULL,
	"year" integer NOT NULL,
	"project_id" text,
	"service_id" text,
	"notes" text,
	"created_at" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "service_deliverables" (
	"id" varchar PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"service_id" text NOT NULL,
	"key" text NOT NULL,
	"label_ar" text NOT NULL,
	"label_en" text NOT NULL,
	"target" integer NOT NULL,
	"completed" integer DEFAULT 0 NOT NULL,
	"icon" text,
	"is_boolean" boolean DEFAULT false,
	"created_at" timestamp DEFAULT now(),
	"updated_at" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "transactions" (
	"id" varchar PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"type" text NOT NULL,
	"category" text,
	"amount" integer NOT NULL,
	"currency" text NOT NULL,
	"description" text,
	"description_en" text,
	"date" text NOT NULL,
	"month" integer NOT NULL,
	"year" integer NOT NULL,
	"client_id" text,
	"service_id" text,
	"employee_id" text,
	"payment_id" text,
	"notes" text,
	"created_at" timestamp DEFAULT now(),
	"updated_at" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "users" (
	"id" varchar PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"email" text NOT NULL,
	"password" text NOT NULL,
	"name" text NOT NULL,
	"name_en" text,
	"role" text DEFAULT 'employee' NOT NULL,
	"permissions" text[],
	"department" text,
	"employee_id" text,
	"is_active" boolean DEFAULT true NOT NULL,
	"created_at" timestamp DEFAULT now(),
	"last_login" timestamp,
	CONSTRAINT "users_email_unique" UNIQUE("email")
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "work_activity_logs" (
	"id" varchar PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"service_id" text NOT NULL,
	"deliverable_id" text,
	"employee_id" text,
	"action" text NOT NULL,
	"previous_value" text,
	"new_value" text,
	"notes" text,
	"created_at" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "work_sessions" (
	"id" varchar PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"employee_id" text NOT NULL,
	"date" text NOT NULL,
	"start_time" text,
	"end_time" text,
	"total_duration" integer DEFAULT 0,
	"break_duration" integer DEFAULT 0,
	"status" text DEFAULT 'active' NOT NULL,
	"segments" text DEFAULT '[]',
	"notes" text,
	"created_at" timestamp DEFAULT now(),
	"updated_at" timestamp DEFAULT now()
);

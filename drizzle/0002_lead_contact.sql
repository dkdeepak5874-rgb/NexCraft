ALTER TABLE leads ADD COLUMN whatsapp TEXT NOT NULL DEFAULT '';
--> statement-breakpoint
ALTER TABLE leads ADD COLUMN contact_consent INTEGER NOT NULL DEFAULT 0 CHECK(contact_consent IN (0,1));
--> statement-breakpoint
ALTER TABLE leads ADD COLUMN updated_at TEXT;

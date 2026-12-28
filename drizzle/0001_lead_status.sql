ALTER TABLE leads ADD COLUMN status TEXT NOT NULL DEFAULT 'new' CHECK(status IN ('new','contacted','closed'));

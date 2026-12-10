-- Version the shared classification cache. Rows written before this migration
-- keep the empty default and are treated as misses, so a poisoned pre-0.9.2
-- row cannot be served to an updated client.
ALTER TABLE classification_cache
  ADD COLUMN cache_version TEXT NOT NULL DEFAULT '';

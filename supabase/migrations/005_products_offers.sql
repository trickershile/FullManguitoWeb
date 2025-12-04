ALTER TABLE products
  ADD COLUMN IF NOT EXISTS sale_price DECIMAL(10,2),
  ADD COLUMN IF NOT EXISTS is_offer BOOLEAN DEFAULT false,
  ADD COLUMN IF NOT EXISTS previous_price DECIMAL(10,2);

-- Optional: Backfill previous_price = price where sale_price is set
UPDATE products SET previous_price = price WHERE sale_price IS NOT NULL AND previous_price IS NULL;


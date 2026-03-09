-- Ejecutar en pgAdmin si la tabla products ya existía sin la columna image
ALTER TABLE products ADD COLUMN IF NOT EXISTS image TEXT;

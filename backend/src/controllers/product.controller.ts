import { Request, Response } from 'express';
import fs from 'fs';
import path from 'path';
import { pool } from '../db';
import { Product } from '../models/product.model';

const uploadsPath = path.join(__dirname, '../../uploads');

export const getProducts = async (_: Request, res: Response) => {
  const result = await pool.query('SELECT * FROM products');
  res.json(result.rows);
};

export const createProduct = async (req: Request, res: Response) => {
  const { name, description, price } = req.body;
  const image = req.file ? req.file.filename : null;
  const result = await pool.query(
    'INSERT INTO products (name, description, price, image) VALUES ($1, $2, $3, $4) RETURNING *',
    [name, description, price, image]
  );
  res.json(result.rows[0]);
};

export const updateProduct = async (req: Request, res: Response) => {
  const { id } = req.params;
  const { name, description, price } = req.body;
  const newImage = req.file?.filename;

  if (newImage) {
    const old = await pool.query('SELECT image FROM products WHERE id = $1', [id]);
    const oldImage = old.rows[0]?.image;
    if (oldImage) {
      const filePath = path.join(uploadsPath, oldImage);
      if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
    }
  }

  const result = newImage
    ? await pool.query(
        'UPDATE products SET name = $1, description = $2, price = $3, image = $4 WHERE id = $5 RETURNING *',
        [name, description, price, newImage, id]
      )
    : await pool.query(
        'UPDATE products SET name = $1, description = $2, price = $3 WHERE id = $4 RETURNING *',
        [name, description, price, id]
      );
  res.json(result.rows[0]);
};

export const deleteProduct = async (req: Request, res: Response) => {
  const { id } = req.params;
  const result = await pool.query('SELECT image FROM products WHERE id = $1', [id]);
  const image = result.rows[0]?.image;
  if (image) {
    const filePath = path.join(uploadsPath, image);
    if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
  }
  await pool.query('DELETE FROM products WHERE id = $1', [id]);
  res.sendStatus(204);
};

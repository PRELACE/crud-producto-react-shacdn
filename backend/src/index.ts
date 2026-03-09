import express from 'express';
import path from 'path';
import cors from 'cors';
import productRoutes from './routes/product.routes';

const app = express();
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));
app.use('/api', productRoutes);

const PORT = process.env.PORT || 3000;
const HOST = process.env.HOST || '0.0.0.0'; // 0.0.0.0 permite acceso desde la red (cloud)

app.listen(Number(PORT), HOST, () => {
  console.log(`Backend on http://localhost:${PORT}`);
});

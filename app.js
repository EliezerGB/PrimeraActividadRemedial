import express from 'express';
import ClientRoutes from './src/routes/ClientRoutes.js'; // Verifica que la carpeta sea src/routes

const app = express();

// Middlewares
app.use(express.json());

// Rutas
app.use('/api/clients', ClientRoutes);

export default app;
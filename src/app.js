// src/app.js
import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import dotenv from "dotenv";

// Importar as rotas de autenticação
import authRoutes from "./routes/auth.js";
// Importar as rotas de wallet
import walletRoutes from "./routes/wallet.js";

dotenv.config();

const app = express();

// Middlewares essenciais
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

// Adicionar as rotas de autenticação
app.use("/api/auth", authRoutes);
// Adicionar as rotas de wallet
app.use("/api/wallet", walletRoutes);

// Placeholder para rotas da API
app.get("/api/ping", (req, res) => {
  res.json({ message: "pong" });
});

// Tratamento de erros genérico
app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({
    error: err.message || "Erro interno do servidor",
  });
});

export default app;
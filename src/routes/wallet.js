// src/routes/wallet.js
import express from "express";
import { getBalance, getStatement } from "../controllers/walletController.js";
import { authenticate } from "../middlewares/authMiddleware.js";

const router = express.Router();

// Consulta de saldo da carteira (protegido)
router.get("/balance", authenticate, getBalance);

// Consulta de extrato da carteira (protegido)
router.get("/statement", authenticate, getStatement);

export default router;
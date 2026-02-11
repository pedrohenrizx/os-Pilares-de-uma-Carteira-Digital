// src/routes/auth.js
import express from "express";
import { register, login } from "../controllers/authController.js";

const router = express.Router();

// Cadastro de usuário (com KYC básico)
router.post("/register", register);

// Login de usuário
router.post("/login", login);

export default router;
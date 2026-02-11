// src/controllers/walletController.js
import { getWalletBalance, getWalletStatement } from "../services/walletService.js";

export const getBalance = async (req, res, next) => {
  try {
    const result = await getWalletBalance(req.user.id);
    return res.status(200).json(result);
  } catch (err) {
    next(err);
  }
};

export const getStatement = async (req, res, next) => {
  try {
    // Limite opcional via query param (?limit=20)
    const limit = parseInt(req.query.limit, 10) || 50;
    const result = await getWalletStatement(req.user.id, limit);
    return res.status(200).json(result);
  } catch (err) {
    next(err);
  }
};
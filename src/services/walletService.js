// src/services/walletService.js
import { createWallet, findWalletByOwnerId } from "../repositories/walletRepository.js";
import Transaction from "../models/Transaction.js";

export const createUserWallet = async (ownerId, currency = "BRL") => {
  // Cria carteira para um usuário recém cadastrado
  return await createWallet({ ownerId, currency });
};

export const getUserWallet = async (ownerId) => {
  return await findWalletByOwnerId(ownerId);
};

export const getWalletBalance = async (ownerId) => {
  const wallet = await findWalletByOwnerId(ownerId);
  if (!wallet) {
    const error = new Error("Carteira não encontrada");
    error.status = 404;
    throw error;
  }
  return {
    walletId: wallet._id,
    balance: wallet.balance,
    currency: wallet.currency,
  };
};

export const getWalletStatement = async (ownerId, limit = 50) => {
  const wallet = await findWalletByOwnerId(ownerId);
  if (!wallet) {
    const error = new Error("Carteira não encontrada");
    error.status = 404;
    throw error;
  }
  // Busca as transações onde a carteira é origem ou destino, ordenando do mais recente
  const txs = await Transaction.find({
    $or: [{ fromWallet: wallet._id }, { toWallet: wallet._id }],
  })
    .sort({ createdAt: -1 })
    .limit(limit)
    .lean();

  return {
    walletId: wallet._id,
    statement: txs,
  };
};
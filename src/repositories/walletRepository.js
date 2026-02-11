// src/repositories/walletRepository.js
import Wallet from "../models/Wallet.js";

export const createWallet = async (walletData) => {
  const wallet = new Wallet(walletData);
  return await wallet.save();
};

export const findWalletByOwnerId = async (ownerId) => {
  return await Wallet.findOne({ ownerId });
};

export const findWalletById = async (id) => {
  return await Wallet.findById(id);
};
// src/services/authService.js
import {
  findUserByEmail,
  findUserByDocument,
  createUser,
} from "../repositories/userRepository.js";
import { createUserWallet } from "./walletService.js";
import { generateAccessToken, generateRefreshToken } from "./tokenService.js";

export const registerUser = async (userData) => {
  // Validação de unicidade
  const existingEmail = await findUserByEmail(userData.email);
  if (existingEmail) {
    const error = new Error("E-mail já cadastrado.");
    error.status = 409;
    throw error;
  }
  const existingDocument = await findUserByDocument(userData.document);
  if (existingDocument) {
    const error = new Error("Documento já cadastrado.");
    error.status = 409;
    throw error;
  }

  // Criação do usuário
  const user = await createUser(userData);

  // Criação automática da carteira para o usuário
  const wallet = await createUserWallet(user._id);

  // Retorno dos dados essenciais
  return {
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      document: user.document,
      kycStatus: user.kycStatus,
    },
    wallet: {
      id: wallet._id,
      balance: wallet.balance,
      currency: wallet.currency,
    },
  };
};

export const loginUser = async (email, password) => {
  const user = await findUserByEmail(email);
  if (!user || !user.isActive) {
    const error = new Error("Credenciais inválidas");
    error.status = 401;
    throw error;
  }

  // Precisa buscar o password (select: false por padrão)
  const userWithPassword = await user.constructor.findOne({ email }).select("+password");
  if (!userWithPassword) {
    const error = new Error("Credenciais inválidas");
    error.status = 401;
    throw error;
  }

  const isMatch = await userWithPassword.comparePassword(password);
  if (!isMatch) {
    const error = new Error("Credenciais inválidas");
    error.status = 401;
    throw error;
  }

  // Geração dos tokens
  const accessToken = generateAccessToken(user._id);
  const refreshToken = generateRefreshToken(user._id);

  return {
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      document: user.document,
      kycStatus: user.kycStatus,
    },
    accessToken,
    refreshToken,
  };
};
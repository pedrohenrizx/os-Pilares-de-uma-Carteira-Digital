// src/controllers/authController.js
import { registerUser, loginUser } from "../services/authService.js";

export const register = async (req, res, next) => {
  try {
    const result = await registerUser(req.body);
    return res.status(201).json(result);
  } catch (err) {
    next(err);
  }
};

export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const result = await loginUser(email, password);
    return res.status(200).json(result);
  } catch (err) {
    next(err);
  }
};
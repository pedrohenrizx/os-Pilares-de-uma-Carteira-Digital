// src/repositories/userRepository.js
import User from "../models/User.js";

export const findUserByEmail = async (email) => {
  return await User.findOne({ email });
};

export const findUserById = async (id) => {
  return await User.findById(id);
};

export const findUserByDocument = async (document) => {
  return await User.findOne({ document });
};

export const createUser = async (userData) => {
  const user = new User(userData);
  return await user.save();
};
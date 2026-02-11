// src/models/Wallet.js
import mongoose from "mongoose";

const walletSchema = new mongoose.Schema(
  {
    ownerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
      unique: true, // Um usuário só pode ter uma carteira principal
    },
    currency: {
      type: String,
      required: true,
      default: "BRL",
      enum: ["BRL"],
    },
    balance: {
      type: Number,
      required: true,
      min: 0,
      default: 0,
    },
    holds: [
      {
        amount: { type: Number, min: 0 },
        reason: { type: String },
        createdAt: { type: Date, default: Date.now },
      },
    ],
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

walletSchema.index({ ownerId: 1 }, { unique: true });

const Wallet = mongoose.model("Wallet", walletSchema);
export default Wallet;
// src/models/Transaction.js
import mongoose from "mongoose";

const transactionSchema = new mongoose.Schema(
  {
    type: {
      type: String,
      enum: ["deposit", "withdraw", "transfer"],
      required: true,
      index: true,
    },
    fromWallet: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Wallet",
      index: true,
    },
    toWallet: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Wallet",
      index: true,
    },
    amount: {
      type: Number,
      required: true,
      min: 0.01,
    },
    fee: {
      type: Number,
      min: 0,
      default: 0,
    },
    status: {
      type: String,
      enum: ["pending", "confirmed", "failed", "reversed"],
      required: true,
      default: "pending",
      index: true,
    },
    idempotencyKey: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
    metadata: {
      type: Object,
      default: {},
    },
    error: {
      type: String,
    },
  },
  {
    timestamps: true,
  }
);

transactionSchema.index({ idempotencyKey: 1 }, { unique: true });

const Transaction = mongoose.model("Transaction", transactionSchema);
export default Transaction;
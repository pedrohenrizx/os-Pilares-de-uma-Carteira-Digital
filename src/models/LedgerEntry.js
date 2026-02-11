// src/models/LedgerEntry.js
import mongoose from "mongoose";

const ledgerEntrySchema = new mongoose.Schema(
  {
    transaction: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Transaction",
      required: true,
      index: true,
    },
    wallet: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Wallet",
      required: true,
      index: true,
    },
    entryType: {
      type: String,
      enum: ["debit", "credit"],
      required: true,
      index: true,
    },
    amount: {
      type: Number,
      required: true,
      min: 0.01,
    },
    balanceAfter: {
      type: Number,
    },
    status: {
      type: String,
      enum: ["pending", "confirmed", "reversed"],
      default: "pending",
      index: true,
    },
    metadata: {
      type: Object,
      default: {},
    },
  },
  {
    timestamps: true,
  }
);

ledgerEntrySchema.index({ transaction: 1, wallet: 1, entryType: 1 });

const LedgerEntry = mongoose.model("LedgerEntry", ledgerEntrySchema);
export default LedgerEntry;
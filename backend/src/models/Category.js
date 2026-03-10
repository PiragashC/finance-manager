const mongoose = require('mongoose');
const { TRANSACTION_TYPES } = require('../utils/constants');

const categorySchema = mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: 'User',
    },
    name: {
      type: String,
      required: true,
    },
    type: {
      type: String,
      required: true,
      enum: [TRANSACTION_TYPES.INCOME, TRANSACTION_TYPES.EXPENSE],
    },
  },
  {
    timestamps: true,
  }
);

// Prevent duplicate category names for same type under user
categorySchema.index({ userId: 1, name: 1, type: 1 }, { unique: true });

const Category = mongoose.model('Category', categorySchema);

module.exports = Category;

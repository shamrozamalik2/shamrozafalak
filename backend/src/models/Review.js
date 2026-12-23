import mongoose from "mongoose";

const reviewSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 80 },
    role: { type: String, trim: true, maxlength: 120, default: null },
    quote: { type: String, required: true, trim: true, maxlength: 500 },
    rating: { type: Number, required: true, min: 1, max: 5 },
    // Seeded example reviews for local development. Never returned in production.
    sample: { type: Boolean, default: false, index: true },
  },
  { timestamps: { createdAt: true, updatedAt: false } }
);

reviewSchema.index({ createdAt: -1 });

export const Review = mongoose.models.Review || mongoose.model("Review", reviewSchema);

import mongoose from "mongoose";

const planSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: [true, "User ID is required"],
      index: true
    },
    planType: {
      type: String,
      required: [true, "Plan type is required"],
      enum: ["free", "basic", "premium", "enterprise"],
      default: "free"
    },
    urls: {
      type: Number,
      required: [true, "URL limit is required"],
      min: [0, "URL limit cannot be negative"],
      default: 10
    },
    qrCodes: {
      type: Number,
      required: [true, "QR code limit is required"],
      min: [0, "QR code limit cannot be negative"],
      default: 5
    },
    expiresAt: {
      type: Date,
      required: [true, "Expiration date is required"],
      default: () => new Date(Date.now() + 30 * 24 * 60 * 60 * 1000) // 30 days from now
    },
    isActive: {
      type: Boolean,
      default: true
    }
  },
  { 
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
  }
);

// Indexes for better performance
planSchema.index({ userId: 1 });
planSchema.index({ expiresAt: 1 });
planSchema.index({ isActive: 1 });

// Virtual for checking if plan is expired
planSchema.virtual('isExpired').get(function() {
  return this.expiresAt < new Date();
});

// Virtual for remaining days
planSchema.virtual('daysRemaining').get(function() {
  const now = new Date();
  const diffTime = this.expiresAt - now;
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return Math.max(0, diffDays);
});

const Plan = mongoose.model("Plan", planSchema);

export default Plan;
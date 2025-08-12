import mongoose from "mongoose";

const codeSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      required: [true, "User ID is required"],
      ref: "User",
      index: true
    },
    code: {
      type: String,
      required: [true, "Verification code is required"],
      minlength: [4, "Code must be at least 4 characters"],
      maxlength: [10, "Code cannot exceed 10 characters"]
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      lowercase: true,
      trim: true,
      match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, "Please enter a valid email"]
    },
    expiresAt: {
      type: Date,
      required: [true, "Expiration date is required"],
      default: () => new Date(Date.now() + 10 * 60 * 1000), // 10 minutes from now
      index: { expireAfterSeconds: 0 } // TTL index to automatically delete expired codes
    },
    isUsed: {
      type: Boolean,
      default: false
    },
    purpose: {
      type: String,
      enum: ["email_verification", "password_reset"],
      default: "email_verification"
    }
  },
  { 
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
  }
);

// Indexes for better performance
codeSchema.index({ userId: 1, purpose: 1 });
codeSchema.index({ email: 1, purpose: 1 });
codeSchema.index({ code: 1, email: 1 });

// Virtual for checking if code is expired
codeSchema.virtual('isExpired').get(function() {
  return this.expiresAt < new Date();
});

// Virtual for remaining time in minutes
codeSchema.virtual('minutesRemaining').get(function() {
  const now = new Date();
  const diffTime = this.expiresAt - now;
  const diffMinutes = Math.ceil(diffTime / (1000 * 60));
  return Math.max(0, diffMinutes);
});

const Code = mongoose.model("Code", codeSchema);

export default Code;
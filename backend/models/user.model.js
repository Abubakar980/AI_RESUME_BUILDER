import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, "Please enter a valid email"]
    },
    username: {
      type: String,
      required: [true, "Username is required"],
      trim: true,
      minlength: [2, "Username must be at least 2 characters long"],
      maxlength: [30, "Username cannot exceed 30 characters"]
    },
    picture: {
      type: String,
      default: "https://res.cloudinary.com/dpb0qryd0/image/upload/v1752848151/download_w9qcwl.png",
      validate: {
        validator: function(v) {
          return /^https?:\/\/.+/.test(v);
        },
        message: "Picture must be a valid URL"
      }
    },
    emailVerified: {
      type: Boolean,
      default: false,
    },
    password: {
      type: String,
      minlength: [6, "Password must be at least 6 characters long"]
    },
    googleId: {
      type: String,
      sparse: true
    },
  },
  { 
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
  }
);

// Indexes for better performance
userSchema.index({ email: 1 });
userSchema.index({ googleId: 1 });

// Virtual for user display name
userSchema.virtual('displayName').get(function() {
  return this.username || this.email.split('@')[0];
});

const User = mongoose.model("User", userSchema);

export default User;

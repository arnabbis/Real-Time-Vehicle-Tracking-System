const mongoose = require("mongoose");
const PERMISSIONS = require("../constants/permission");

const adminSchema = new mongoose.Schema(
  {
    adminName: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: String,
      select: false,
    },
    role: {
      type: String,
      enum: ["SUPER_ADMIN", "ADMIN", "VEHICLE_MANAGER"],
      default: "VEHICLE_MANAGER",
    },
    permissions: {
       type: [String],
      enum: Object.values(PERMISSIONS),
      default: [
        PERMISSIONS.VEHICLE_ONBOARD,
        PERMISSIONS.VEHICLE_VIEW,
      ],
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    lastLoginAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  },
);

module.exports = mongoose.model("Admin", adminSchema);

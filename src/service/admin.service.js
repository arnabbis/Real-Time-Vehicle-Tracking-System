const adminModel = require("../model/admin.model");
const AppError = require("../util/ApiError");
const bcrypt = require("bcrypt");
const ROLE_PERMISSIONS = require("../constants/rolePermission");

module.exports.registerAdmin = async (data) => {
  try {
    if (!data || Object.keys(data).length == 0) {
      throw new AppError("Request body cannot be empty", 400);
    }
    const { adminName, email, password, role } = data;
    if (
      typeof adminName !== "string" ||
      !adminName.trim() ||
      typeof email !== "string" ||
      !email.trim() ||
      typeof password !== "string" ||
      !password.trim() ||
      typeof role !== "string" ||
      !role.trim()
    ) {
      throw new AppError("Admin name, email and password are required", 400);
    }
    const normalizedEmail = email.trim().toLocaleLowerCase();
    const normalizedRole = role.trim().toUpperCase();

    if (
      !Object.prototype.hasOwnProperty.call(ROLE_PERMISSIONS, normalizedRole)
    ) {
      throw new AppError("Invalid admin role", 400);
    }

    const existingEmail = await adminModel.findOne({
      email: normalizedEmail,
    });

    if (existingEmail) {
      throw new AppError("Admin already exists with this email", 409);
    }
    const permission = ROLE_PERMISSIONS[normalizedRole];
    const hashedPassword = await bcrypt.hash(password, 12);
    const createAdmin = new adminModel({
      adminName: adminName.trim(),
      email: normalizedEmail,
      password: hashedPassword,
      role: normalizedRole,
      permissions: permission,
      isActive: true,
    });

    return await createAdmin.save();
  } catch (err) {
    console.log("Error while registering Admin....", err.message);
    if (err instanceof AppError) {
      throw err;
    }
    if (err.code === 11000) {
      throw new AppError("Admin already exists with this email", 409);
    }
    throw new AppError("Internal Server Error", 500);
  }
};

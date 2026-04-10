import mongoose from "mongoose";
import dotenv from "dotenv";
import User from "../models/User.js";
//import { adminLogger } from "../utils/logger.js";

dotenv.config();

const requiredEnv = ["mongo_url", "ADMIN_FULL_NAME", "ADMIN_EMAIL", "ADMIN_PASSWORD", "ADMIN_PHONE"];

const missing = requiredEnv.filter((key) => !process.env[key]);
if (missing.length > 0) {
  console.log("Missing required environment variables", { missing });
  process.exit(1);
}

const run = async () => {
  try {
    await mongoose.connect(process.env.mongo_url);

    const fullName = process.env.ADMIN_FULL_NAME.trim();
    const email = process.env.ADMIN_EMAIL.trim().toLowerCase();
    const password = process.env.ADMIN_PASSWORD;
    const phone = process.env.ADMIN_PHONE;
    const replaceExisting = String(process.env.ADMIN_REPLACE_EXISTING || "false").toLowerCase() === "true";

    // Parse full name into first and last name
    const nameParts = fullName.split(" ");
    const firstName = nameParts[0];
    const lastName = nameParts.length > 1 ? nameParts.slice(1).join(" ") : nameParts[0];

    const existing = await User.findOne({ email });
    if (existing) {
      if (existing.role === "admin") {
        console.log("Admin account already exists for this email", { email });
        return;
      }

      if (!replaceExisting) {
        console.log("A non-admin user already exists and replace is disabled", { email });
        console.log("Set ADMIN_REPLACE_EXISTING=true to delete and recreate this user as admin");
        return;
      } else {
        await User.deleteOne({ _id: existing._id });
        console.log("Deleted existing non-admin user before admin creation", { email });
      }
    }

    // Don't hash manually - let User model pre-save hook handle it
    await User.create({
      firstName,
      lastName,
      email,
      phone,
      password: password,
      role: "admin",
      isActive: true,
    });

    console.log("Admin user created successfully", { email });
  } catch (error) {
    console.log("Failed to create admin", { error: error.message, stack: error.stack });
    process.exitCode = 1;
  } finally {
    await mongoose.connection.close();
  }
};

run();

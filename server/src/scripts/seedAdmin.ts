import "dotenv/config";
import bcrypt from "bcryptjs";
import mongoose from "mongoose";
const User = require("../models/userModel.js");

async function seedAdmin(): Promise<void> {
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD;
  const mongoUri = process.env.MONGODB_URI;

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new Error("ADMIN_EMAIL must be a valid email address.");
  }
  if (!password || password.length < 8 || Buffer.byteLength(password, "utf8") > 72) {
    throw new Error("ADMIN_PASSWORD must be between 8 and 72 UTF-8 bytes.");
  }
  if (!mongoUri) {
    throw new Error("MONGODB_URI must be configured.");
  }

  try {
    await mongoose.connect(mongoUri, { serverSelectionTimeoutMS: 5000 });
    const passwordHash = await bcrypt.hash(password, 12);
    await User.findOneAndUpdate(
      { email },
      {
        $set: {
          name: "HarGhar Admin",
          email,
          passwordHash,
          role: "admin",
        },
      },
      { upsert: true, runValidators: true, setDefaultsOnInsert: true },
    );
    console.info(`Admin ready: ${email}`);
  } finally {
    await mongoose.disconnect();
  }
}

void seedAdmin().catch((error: unknown) => {
  const mongoUri = process.env.MONGODB_URI;
  const message = error instanceof Error ? error.message : "Unknown error.";
  console.error(`Unable to seed admin: ${mongoUri ? message.replace(mongoUri, "[redacted MongoDB URI]") : message}`);
  process.exitCode = 1;
});

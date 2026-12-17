import "dotenv/config";
import { stdin, stdout } from "node:process";
import { createInterface } from "node:readline";
import mongoose from "mongoose";
import { z } from "zod";
import { ADMIN_ROLES, AdminModel, type AdminRole } from "../models/admin.model";
import { hashPassword } from "../services/auth.service";

const emailSchema = z.string().trim().toLowerCase().email("Enter a valid email address.");

function askVisible(query: string): Promise<string> {
  const rl = createInterface({ input: stdin, output: stdout });
  return new Promise((resolve) => {
    rl.question(query, (answer) => {
      rl.close();
      resolve(answer);
    });
  });
}

function askHidden(query: string): Promise<string> {
  return new Promise((resolve) => {
    stdout.write(query);
    let value = "";
    stdin.setRawMode(true);
    stdin.resume();
    stdin.setEncoding("utf8");

    const onData = (character: string): void => {
      switch (character) {
        case "\n":
        case "\r":
        case "\u0004":
          stdin.setRawMode(false);
          stdin.pause();
          stdin.removeListener("data", onData);
          stdout.write("\n");
          resolve(value);
          break;
        case "\u0003":
          process.exit(130);
          break;
        case "\u007f":
        case "\b":
          if (value.length > 0) {
            value = value.slice(0, -1);
            stdout.write("\b \b");
          }
          break;
        default:
          if (character >= " ") {
            value += character;
            stdout.write("*");
          }
      }
    };

    stdin.on("data", onData);
  });
}

function fail(message: string): void {
  console.error(message);
  process.exitCode = 1;
}

async function main(): Promise<void> {
  const mongoUri = process.env.MONGODB_URI?.trim();
  if (!mongoUri) {
    fail("MONGODB_URI is required. Copy server/.env.example to server/.env and set it.");
    return;
  }

  let rawEmail = process.env.ADMIN_EMAIL?.trim() ?? "";
  let password = process.env.ADMIN_PASSWORD ?? "";

  if (stdin.isTTY && (!rawEmail || !password)) {
    if (!rawEmail) rawEmail = (await askVisible("Admin email: ")).trim();
    if (!password) password = await askHidden("Admin password: ");
  }

  const emailResult = emailSchema.safeParse(rawEmail);
  if (!emailResult.success) {
    fail(emailResult.error.issues[0]?.message ?? "Enter a valid email address.");
    return;
  }
  const email = emailResult.data;

  if (password.length < 8) {
    fail("The password must be at least 8 characters long.");
    return;
  }

  const role = (process.env.ADMIN_ROLE?.trim() || "admin") as AdminRole;
  if (!ADMIN_ROLES.includes(role)) {
    fail(`ADMIN_ROLE must be one of: ${ADMIN_ROLES.join(", ")}.`);
    return;
  }

  await mongoose.connect(mongoUri, { serverSelectionTimeoutMS: 5000 });

  try {
    const existing = await AdminModel.findOne({ email });
    if (existing) {
      console.log(`An admin account for ${email} already exists. No changes were made.`);
      return;
    }

    const passwordHash = await hashPassword(password);
    await AdminModel.create({ email, passwordHash, role });
    console.log(`Admin account created for ${email} with role "${role}".`);
  } finally {
    await mongoose.disconnect();
  }
}

void main().catch((error: unknown) => {
  console.error("Unable to create the admin account:", error instanceof Error ? error.message : error);
  process.exitCode = 1;
});

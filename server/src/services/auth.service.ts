import bcrypt from "bcryptjs";
import { AdminModel, type AdminDocument } from "../models/admin.model";

const HASH_ROUNDS = 12;

const DUMMY_HASH = bcrypt.hashSync("harghar-invalid-credential", HASH_ROUNDS);

export function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, HASH_ROUNDS);
}

export async function findAdminByEmail(email: string): Promise<AdminDocument | null> {
  return AdminModel.findOne({ email: email.trim().toLowerCase() }).select("+passwordHash");
}

export async function verifyAdminCredentials(
  email: string,
  password: string,
): Promise<AdminDocument | null> {
  const admin = await findAdminByEmail(email);

  if (!admin) {
    await bcrypt.compare(password, DUMMY_HASH);
    return null;
  }

  const passwordMatches = await bcrypt.compare(password, admin.passwordHash);
  return passwordMatches ? admin : null;
}

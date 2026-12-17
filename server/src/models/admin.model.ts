import { Schema, model, type HydratedDocument, type InferSchemaType } from "mongoose";

export const ADMIN_ROLES = ["admin", "superadmin"] as const;
export type AdminRole = (typeof ADMIN_ROLES)[number];

const adminSchema = new Schema(
  {
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      index: true,
    },
    passwordHash: { type: String, required: true, select: false },
    role: { type: String, enum: ADMIN_ROLES, default: "admin", required: true },
    name: { type: String, trim: true, default: "" },
  },
  { timestamps: true },
);

export type Admin = InferSchemaType<typeof adminSchema>;
export type AdminDocument = HydratedDocument<Admin>;

export const AdminModel = model("Admin", adminSchema);

export interface SafeAdmin {
  id: string;
  email: string;
  name: string;
  role: AdminRole;
}

export function toSafeAdmin(admin: AdminDocument): SafeAdmin {
  return {
    id: admin.id,
    email: admin.email,
    name: admin.name ?? "",
    role: admin.role,
  };
}

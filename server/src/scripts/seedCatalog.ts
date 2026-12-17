import "dotenv/config";
import mongoose from "mongoose";

const Category = require("../models/categoryModel.js");

async function seedCatalog(): Promise<void> {
  const mongoUri = process.env.MONGODB_URI;
  if (!mongoUri) throw new Error("MONGODB_URI must be configured.");

  await mongoose.connect(mongoUri, { serverSelectionTimeoutMS: 5000 });
  const categories = [
    ["Fashion", "fashion"],
    ["Furniture", "furniture"],
    ["Beauty & Health", "beauty-health"],
    ["Electronics", "electronics"],
  ];
  for (const [name, slug] of categories) {
    await Category.findOneAndUpdate(
      { slug },
      { $set: { name, slug, isActive: true } },
      { upsert: true, runValidators: true, setDefaultsOnInsert: true },
    );
  }
  await mongoose.disconnect();
  console.info(`Catalog categories ready: ${categories.length}`);
}

void seedCatalog().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : "Unable to seed catalog.");
  process.exitCode = 1;
});

import "dotenv/config";
import { connectDB } from "../config/db.js";
import Product from "../models/Product.js";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

(async function seed() {
  try {
    await connectDB(process.env.MONGO_URI);
    const raw = fs.readFileSync(path.join(__dirname, "products.json"), "utf-8");
    const products = JSON.parse(raw);

    await Product.deleteMany({});
    await Product.insertMany(products);

    console.log(`Seeded ${products.length} products`);
    process.exit(0);
  } catch (e) {
    console.error(e);
    process.exit(1);
  }
})();

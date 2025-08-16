import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    description: String,
    category: String,
    brand: String,
    image: String,
    price: { type: Number, required: true, min: 0 },
    stock: { type: Number, default: 0 },
    rating: { type: Number, default: 0, min: 0, max: 5 }
  },
  { timestamps: true }
);

// helpful for search
productSchema.index({ name: "text", description: "text" });
productSchema.index({ category: 1, brand: 1, price: 1, rating: -1 });

export default mongoose.model("Product", productSchema);

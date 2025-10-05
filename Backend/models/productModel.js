import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    description: { type: String, required: true },
    price: { type: Number, required: true },
    image: { type: [String], required: true }, // array of image filenames
    category: { type: String, required: true },
    subCategory: { type: String },              // optional subcategory
    sizes: { type: [String], required: true },  // array of sizes
    bestseller: { type: Boolean, default: false },
    date: { type: Date, default: Date.now },    // auto timestamp
  },
  { timestamps: true } // also adds createdAt, updatedAt
);

const productModel =
  mongoose.models.Product || mongoose.model("Product", productSchema);

export default productModel;

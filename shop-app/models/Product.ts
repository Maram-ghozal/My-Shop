import mongoose, { Schema, Document, Model } from "mongoose";

export interface IProduct extends Document {
  title: string;
  description: string;
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  brand: string;
  category: string;
  thumbnail: string;
  images: string[];
  createdAt: Date;
  updatedAt: Date;
}

const ProductSchema = new Schema<IProduct>(
  {
    title:              { type: String, required: true, trim: true },
    description:        { type: String, required: true },
    price:              { type: Number, required: true, min: 0 },
    discountPercentage: { type: Number, default: 0, min: 0, max: 100 },
    rating:             { type: Number, default: 0, min: 0, max: 5 },
    stock:              { type: Number, required: true, min: 0 },
    brand:              { type: String, default: "" },
    category:           { type: String, required: true },
    thumbnail:          { type: String, default: "" },
    images:             { type: [String], default: [] },
  },
  { timestamps: true }
);

const Product: Model<IProduct> =
  mongoose.models.Product || mongoose.model<IProduct>("Product", ProductSchema);

export default Product;

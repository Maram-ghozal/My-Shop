import mongoose, { Schema, Document, Model } from "mongoose";

export interface ICartItem {
  productId: string;
  title: string;
  price: number;
  thumbnail: string;
  quantity: number;
}

export interface ICart extends Document {
  sessionId: string;
  items: ICartItem[];
  createdAt: Date;
  updatedAt: Date;
}

const CartItemSchema = new Schema<ICartItem>({
  productId: { type: String, required: true },
  title:     { type: String, required: true },
  price:     { type: Number, required: true },
  thumbnail: { type: String, default: "" },
  quantity:  { type: Number, required: true, min: 1, default: 1 },
});

const CartSchema = new Schema<ICart>(
  {
    sessionId: { type: String, required: true, unique: true },
    items:     { type: [CartItemSchema], default: [] },
  },
  { timestamps: true }
);

const Cart: Model<ICart> =
  mongoose.models.Cart || mongoose.model<ICart>("Cart", CartSchema);

export default Cart;

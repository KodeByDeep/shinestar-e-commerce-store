import { Schema, model, models, Document } from "mongoose";
import type { Category, Badge } from "@/types";

export interface IProductDocument extends Document {
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  category: Category;
  images: string[];
  sizes: string[];
  colours: { name: string; hex: string }[];
  stock: number;
  badge: Badge;
  rating: number;
  numReviews: number;
  reviews: {
    user: Schema.Types.ObjectId;
    name: string;
    rating: number;
    comment: string;
    createdAt: Date;
  }[];
  createdBy: Schema.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
  discountPercent: number; // virtual
}

const reviewSchema = new Schema(
  {
    user: { type: Schema.Types.ObjectId, ref: "User", required: true },
    name: { type: String, required: true },
    rating: { type: Number, required: true },
    comment: { type: String, required: true },
  },
  { timestamps: true }
);

const colourSchema = new Schema(
  {
    name: { type: String, required: true },
    hex: { type: String, required: true },
  },
  { _id: false }
);

const productSchema = new Schema<IProductDocument>(
  {
    name: {
      type: String,
      required: [true, "Product name is required"],
    },
    description: {
      type: String,
      required: [true, "Product description is required"],
    },
    price: {
      type: Number,
      required: [true, "Product price is required"],
      min: [0, "Price cannot be negative"],
    },
    originalPrice: {
      type: Number,
    },
    category: {
      type: String,
      required: [true, "Product category is required"],
      enum: ["Jewellery", "Hair Accessories", "Clothing"],
    },
    images: [{ type: String }],
    sizes: [{ type: String }],
    colours: [colourSchema],
    stock: {
      type: Number,
      required: true,
      default: 0,
    },
    badge: {
      type: String,
      enum: ["NEW", "SALE", null],
      default: null,
    },
    rating: {
      type: Number,
      default: 0,
    },
    numReviews: {
      type: Number,
      default: 0,
    },
    reviews: [reviewSchema],
    createdBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

// Virtual field — calculated on the fly, never stored
productSchema.virtual("discountPercent").get(function () {
  if (this.originalPrice && this.originalPrice > this.price) {
    return Math.round(
      ((this.originalPrice - this.price) / this.originalPrice) * 100
    );
  }
  return 0;
});

const Product =
  models.Product || model<IProductDocument>("Product", productSchema);

export default Product;

import mongoose from "mongoose";

const orderSchema = mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    orderItems: {
      product: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Product",
        required: true,
      },
      qty: { type: Number, required: true, default: 1 },
    },
    totalPrice: { type: Number, required: true },
  },
  { timestamps: true },
);

export default mongoose.model("Orders", orderSchema);

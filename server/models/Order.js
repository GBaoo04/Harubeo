import mongoose from "mongoose";

const OrderSchema = new mongoose.Schema({
  userName: String,
  tableNumber: String,
  items: [
    {
      name: String,
      quantity: Number,
      price: Number,
      status: {
        type: String,
        default: "pending",
      },
    },
  ],
  isPaid: {
    type: Boolean,
    default: false,
  },
  totalPrice: {
    type: Number,
    default: 0,
  },
});

const Order = mongoose.model("Order", OrderSchema);
export default Order;

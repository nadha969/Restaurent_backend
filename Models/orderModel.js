const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  name: { type: String, required: true },
  contact: { type: String, required: true },
  tableNumber: { type: Number },
  peopleCount: { type: Number },
  items: [
    {
      itemId: String,
      itemName: String,
      itemImage: String,
      price: Number,
      quantity: { type: Number, default: 1 }
    }
  ],
  totalAmount: { type: Number, required: true },
  totalItems: { type: Number, required: true },
status: {
  type: String,
  default: "Pending"
}

}, { timestamps: true });

const orders = mongoose.model("orders", orderSchema);
module.exports = orders;

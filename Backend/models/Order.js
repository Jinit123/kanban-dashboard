const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema(
    {
        orderNumber: {
            type: String,
            required: true
        },
        customerName: {
            type: String,
            required: true
        },
        items: {
            type: [String],
            required: true
        },
        totalAmount: {
            type: Number,
            required: true
        },
        paymentStatus: {
            type: String,
            enum: ["paid", "unpaid"]
        },
        paymentMode: {
            type: String,
            enum: ["cash", "card", "upi"],
            required: true
        },
        status: {
            type: String,
            enum: ["pending", "accepted", "preparing", "ready", "delivered", "rejected"],
            default: "pending"
        },
    }, { timestamps: true })

module.exports = mongoose.model("Order", orderSchema);    
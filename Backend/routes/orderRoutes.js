const express = require("express");
const Order = require("../models/Order");

const router = express.Router();

router.post("/create", async (req, res) => {
    try {
        console.log(req.body);

        const order = await Order.create(req.body);

        res.status(200).json({
            message: "Order Created Successfully",
            order
        })
    }
    catch (err) {
        console.log("Error in creating order:", err);
        res.status(500).json({
            message: err.message
        })
    }
})

router.get("/", async (req, res) => {
    try {

        const page = Number(req.query.page) || 1;
        const limit = Number(req.query.limit) || 5;
        const status = req.query.status;

        const query = status ? { status } : {};

        const orders = await Order.find(query)
            .sort({ createdAt: -1 })
            .skip((page - 1) * limit)
            .limit(Number(limit))

        const total = await Order.countDocuments(query);

        const currentPage = page;

        const totalPages = Math.ceil(total / limit);

        res.json({
            orders,
            total,
            currentPage,
            totalPages
        })
    } catch (err) {
        console.log("Error In Fetching order:", err);
        res.status(500).json({
            message: err.message
        })
    }
})

router.get("/:id", async (req, res) => {
    try {
        const order = await Order.findById(req.params.id);

        if (!order) {
            console.log("Order Not Found");
            return res.status(404).json({ message: "Order Not Found" })
        }

        res.json({
            order,
        })

    } catch (err) {
        console.log("Error in Fetching Order", err);
        res.status(500).json({
            message: err.message
        })
    }
})

router.put("/:id", async (req, res) => {
    try {
        const { status } = req.body;

        const order = await Order.findByIdAndUpdate(req.params.id,
            req.body,
            { new: true }
        )

        if (!order) {
            console.log("Order Not Found");
            return res.status(404).json({ message: "Order Not Found" })
        }

        res.json({
            message: "Order Status Updated Successfully",
            order
        })
    } catch (error) {
        console.log("Error in Updating Order", err);
        res.status(500).json({
            message: err.message
        })
    }
});

router.delete("/:id", async (req, res) => {
    try {
        const deleteOrder = await Order.findByIdAndDelete(req.params.id);

        if (!deleteOrder) {
            console.log("Order Not Found");
            return res.status(404).json({
                message: "Order Not Found"
            });
        }

        res.json({

            message: "Order Deleted Successfully",
            deleteOrder
        })
    } catch (err) {
        console.log("Error In Deleting Order:", err);
        res.status(500).json({
            message: err.message
        })
    }
})

module.exports = router;
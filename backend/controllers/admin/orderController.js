
const mongoose = require("mongoose");
const Order = require("../../models/orderModel");

const getAllOrdersOfAllUsers = async (req, res) => {
    try {
        const orders = await Order.find({}).sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            data: orders,
        });
    } catch (e) {
        console.error(e);

        return res.status(500).json({
            success: false,
            message: "Some error occurred!",
        });
    }
};

const getOrderDetailsForAdmin = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid order ID!",
            });
        }

        const order = await Order.findById(id);

        if (!order) {
            return res.status(404).json({
                success: false,
                message: "Order not found!",
            });
        }

        return res.status(200).json({
            success: true,
            data: order,
        });
    } catch (e) {
        console.error(e);

        return res.status(500).json({
            success: false,
            message: "Some error occurred!",
        });
    }
};

const updateOrderStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { orderStatus } = req.body;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid order ID!",
            });
        }

        const allowedStatuses = [
            "pending",
            "confirmed",
            "shipped",
            "delivered",
            "cancelled",
        ];

        if (!allowedStatuses.includes(orderStatus)) {
            return res.status(400).json({
                success: false,
                message: "Invalid order status!",
            });
        }

        const order = await Order.findByIdAndUpdate(
            id,
            { $set: { orderStatus } },
            { new: true, runValidators: true }
        );

        if (!order) {
            return res.status(404).json({
                success: false,
                message: "Order not found!",
            });
        }

        return res.status(200).json({
            success: true,
            message: "Order status updated successfully!",
            data: order,
        });
    } catch (e) {
        console.error(e);

        return res.status(500).json({
            success: false,
            message: "Some error occurred!",
        });
    }
};

module.exports = {
    getAllOrdersOfAllUsers,
    getOrderDetailsForAdmin,
    updateOrderStatus,
};

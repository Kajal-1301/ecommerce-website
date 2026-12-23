const { ordersController } = require("../../helpers/paypal");
const Order = require("../../models/orderModel");
const Cart = require("../../models/cartModel");
const Product = require("../../models/productsModel");

const createOrder = async (req, res) => {
  try {
    const {
      userId,
      cartItems,
      addressInfo,
      totalAmount,
      cartId,
    } = req.body;

    // Create PayPal order

    const response = await ordersController.createOrder({
      body: {
        intent: "CAPTURE",

        purchaseUnits: [
          {
            amount: {
              currencyCode: "USD",
              value: Number(totalAmount).toFixed(2),
            },
          },
        ],

        paymentSource: {
          paypal: {
            experienceContext: {
              returnUrl: "http://localhost:5173/shop/paypal-return",
              cancelUrl: "http://localhost:5173/shop/paypal-cancel",
              userAction: "PAY_NOW",
            },
          },
        },
      },
    });

    const paypalOrder = response.result;


    // Find approval URL

    const approvalURL = paypalOrder.links.find(
      (link) => link.rel === "payer-action" || link.rel === "approve"
    )?.href;

    if (!approvalURL) {
      throw new Error("PayPal approval URL not found");
    }

    // Save order in MongoDB

    const newlyCreatedOrder = new Order({
      userId,
      cartId,
      cartItems,
      addressInfo,

      orderStatus: "pending",
      paymentMethod: "paypal",
      paymentStatus: "pending",

      totalAmount,
      orderDate: new Date(),
      orderUpdateDate: new Date(),

      // Store PayPal order ID

      paymentId: paypalOrder.id,
      payerId: "",
    });

    await newlyCreatedOrder.save();

    res.status(201).json({
      success: true,
      approvalURL,
      orderId: newlyCreatedOrder._id,
      paypalOrderId: paypalOrder.id,
    });
  } catch (e) {
    console.log("PayPal create order error:", e);

    res.status(500).json({
      success: false,
      message: "Error while creating PayPal payment",
    });
  }
};


const capturePayment = async (req, res) => {
  try {
    const { paypalOrderId, orderId } = req.body;

    const order = await Order.findById(orderId);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order cannot be found",
      });
    }

    // Prevent duplicate stock deduction

    if (order.paymentStatus === "paid") {
      return res.status(200).json({
        success: true,
        message: "Payment already completed",
        data: order,
      });
    }

    // Capture payment using PayPal SDK

    const response = await ordersController.captureOrder({
      id: paypalOrderId,
    });

    const captureResult = response.result;

    // Verify payment status

    if (captureResult.status !== "COMPLETED") {
      return res.status(400).json({
        success: false,
        message: "PayPal payment was not completed",
      });
    }

    // Get actual capture ID

    const captureId =
      captureResult.purchaseUnits?.[0]?.payments?.captures?.[0]?.id;

    // Update product stock

    for (const item of order.cartItems) {
      const product = await Product.findById(item.productId);

      if (!product) {
        return res.status(404).json({
          success: false,
          message: `Product not found: ${item.productId}`,
        });
      }

      if (product.totalStock < item.quantity) {
        return res.status(400).json({
          success: false,
          message: `Not enough stock for ${product.title}`,
        });
      }

      product.totalStock -= item.quantity;

      await product.save();
    }

    // Update order

    order.paymentStatus = "paid";
    order.orderStatus = "confirmed";
    order.paymentId = captureId || paypalOrderId;
    order.orderUpdateDate = new Date();

    await order.save();

    // Remove cart

    await Cart.findByIdAndDelete(order.cartId);

    res.status(200).json({
      success: true,
      message: "Order confirmed",
      data: order,
    });
  } catch (e) {
    console.log("PayPal capture error:", e);

    res.status(500).json({
      success: false,
      message: "Error while capturing PayPal payment",
    });
  }
};


const getAllOrdersByUser = async (req, res) => {
  try {
    const { userId } = req.params;

    const orders = await Order.find({ userId });

    if (!orders.length) {
      return res.status(404).json({
        success: false,
        message: "No orders found!",
      });
    }

    res.status(200).json({
      success: true,
      data: orders,
    });
  } catch (e) {
    console.log(e);

    res.status(500).json({
      success: false,
      message: "Some error occurred!",
    });
  }
};


const getOrderDetails = async (req, res) => {
  try {
    const { id } = req.params;

    const order = await Order.findById(id);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found!",
      });
    }

    res.status(200).json({
      success: true,
      data: order,
    });
  } catch (e) {
    console.log(e);

    res.status(500).json({
      success: false,
      message: "Some error occurred!",
    });
  }
};


module.exports = {
  createOrder,
  capturePayment,
  getAllOrdersByUser,
  getOrderDetails,
};
const express = require("express")
const mainRouter = express.Router()

const userRouter = require("../auth/authRoutes")

const adminProductsRouter = require("../admin/productRoutes")
const adminOrderRouter = require("../admin/orderRoutes")

const shopProductRouter = require("../shop/productRoutes")
const shopCartRouter = require("../shop/cartRoutes")
const shopAddressRouter = require("../shop/addressRoutes")
const shopOrderRouter = require("../shop/orderRoutes")
const shopReviewRouter = require("../shop/reviewRoutes")
const shopSearchRouter = require("../shop/searchRoutes")


const commonFeatureRouter = require("../common/featureRoutes");


//------------------------------------------------

mainRouter.use("/api/auth", userRouter)

mainRouter.use("/api/admin/products", adminProductsRouter)
mainRouter.use("/api/admin/orders", adminOrderRouter)

mainRouter.use("/api/shop/products", shopProductRouter)
mainRouter.use("/api/shop/cart", shopCartRouter)
mainRouter.use("/api/shop/order", shopOrderRouter)
mainRouter.use("/api/shop/address", shopAddressRouter)
mainRouter.use("/api/shop/review", shopReviewRouter)
mainRouter.use("/api/shop/search", shopSearchRouter)

mainRouter.use("/api/common/feature", commonFeatureRouter);


module.exports = mainRouter
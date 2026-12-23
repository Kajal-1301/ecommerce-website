const { imageUploadUtil } = require("../../helpers/cloudinary");
const Product = require("../../models/productsModel");

const handleImageUpload = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Image is required",
      });
    }

    const b64 = req.file.buffer.toString("base64");

    const url = `data:${req.file.mimetype};base64,${b64}`;

    const result = await imageUploadUtil(url);

    res.status(200).json({
      success: true,
      result,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Error occurred while uploading image",
    });
  }
};

// Add a new product

const addProduct = async (req, res) => {
  try {
    const { image, title, description, category, brand, price, salePrice, totalStock, averageReview } = req.body;

    const newlyCreatedProduct = new Product({ image, title, description, category, brand, price, salePrice, totalStock, averageReview });

    await newlyCreatedProduct.save();

    res.status(201).json({
      success: true,
      data: newlyCreatedProduct,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Error occurred",
    });
  }
};

// Fetch all products

const fetchAllProducts = async (req, res) => {
  try {
    const listOfProducts = await Product.find();

    res.status(200).json({
      success: true,
      data: listOfProducts,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Error occurred",
    });
  }
};


// Edit a product
const editProduct = async (req, res) => {
  try {
    const { id } = req.params;

    const { image, title, description, category, brand, price, salePrice, totalStock, averageReview } = req.body;

    const product = await Product.findById(id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    product.title = title;
    product.description = description;
    product.category = category;
    product.brand = brand;
    product.price = price;
    product.salePrice = salePrice;
    product.totalStock = totalStock;
    product.averageReview = averageReview;

    if (image) {
      product.image = image;
    }

    await product.save();

    res.status(200).json({
      success: true,
      data: product,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Error occurred",
    });
  }
};

// Delete a product

const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;

    const product = await Product.findByIdAndDelete(id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Product deleted successfully",
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Error occurred",
    });
  }
};

module.exports = { handleImageUpload, addProduct, fetchAllProducts, editProduct, deleteProduct };


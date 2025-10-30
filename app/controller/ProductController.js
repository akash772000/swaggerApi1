const Product = require("../model/Product");
const fs = require("fs");

class ProductController {
async addProduct(req, res) {
  let imagePath = null;

  try {
    const { name, price, description, category } = req.body;

    // ✅ Save image if exists
    if (req.file) {
      imagePath = "/uploads/images/" + req.file.filename;
    }

    // ✅ Create product
    const product = await Product.create({
      name,
      price,
      description,
      category,
      image: imagePath,
      user: req.user.id
    });

    return res.status(201).json({
      message: "Product created",
      product
    });

  } catch (error) {

    // ✅ If image uploaded but error happened → delete file
    if (imagePath) {
      const fullPath = path.join(__dirname, "../../", imagePath);
      fs.unlink(fullPath, (err) => {
        if (err) console.log("Failed to delete image:", err);
      });
    }

    return res.status(500).json({
      message: "Server error",
      error: error.message
    });
  }
}


  async getProducts(req, res) {
    const products = await Product.find({ user: req.user.id });
    res.json(products);
  }

  async deleteProduct(req, res) {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: "Not found" });

    fs.unlink(product.image, () => {}); // delete file
    await product.deleteOne();
    res.json({ message: "Product deleted" });
  }

 async updateProduct(req, res) {
  let newImagePath = null; // track new image for rollback

  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found" });

    // Save new image path if user uploaded image
    if (req.file) {
      newImagePath = "/uploads/images/" + req.file.filename;

      // Delete old image safely if exists
      if (product.image) {
        const oldImageFullPath = path.join(__dirname, "../../", product.image);
        fs.unlink(oldImageFullPath, err => {
          if (err) console.log("Old image delete failed:", err);
        });
      }

      product.image = newImagePath;
    }

    // Update other fields
    product.name = req.body.name || product.name;
    product.price = req.body.price || product.price;
    product.description = req.body.description || product.description;
    product.category = req.body.category || product.category;

    await product.save();

    return res.json({
      message: "Product updated",
      product
    });

  } catch (error) {
    // If image uploaded but error happened → rollback (delete new image)
    if (newImagePath) {
      const newImageFullPath = path.join(__dirname, "../../", newImagePath);
      fs.unlink(newImageFullPath, err => {
        if (err) console.log("Rollback image delete failed:", err);
      });
    }

    return res.status(500).json({
      message: "Server error",
      error: error.message
    });
  }
}
}

module.exports = new ProductController();

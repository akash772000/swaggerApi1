const router = require("express").Router();
const ProductController = require("../controller/ProductController");
const upload = require("../helper/imageUpload");
const auth = require("../middleware/Auth");



router.post("/add", auth, upload.single("image"),ProductController.addProduct);
router.get("/", auth,ProductController.getProducts);
router.delete("/:id", auth,ProductController.deleteProduct);
router.put("/:id", auth, upload.single("image"),ProductController.updateProduct);

module.exports = router;

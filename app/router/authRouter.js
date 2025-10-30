const express = require("express");
const AuthController = require("../controller/AuthController");
const auth = require("../middleware/Auth");
const router = express.Router();



router.post("/register",AuthController.register);
router.post("/login",AuthController.login);
router.get("/profile",auth,AuthController.profile);


module.exports = router;

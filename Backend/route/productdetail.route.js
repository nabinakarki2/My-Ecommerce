const express = require("express");
const ProductController = require("../controller/productdetail.controller");
const router = express.Router();

router.post("/", ProductController.postproduct);
router.get("/", ProductController.getproduct);
router.get("/:id", ProductController.getsingleproduct);
router.delete("/:id", ProductController.deleteproduct);
router.put("/:id", ProductController.updateproduct);

module.exports = router;

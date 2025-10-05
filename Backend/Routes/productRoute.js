import express from "express";
import {
  listProduct,
  addProduct,
  removeProduct,
  singleProduct,
} from "../controllers/ProductsController.js";
import upload from "../middleware/multer.js";
import adminAuth from "../middleware/adminAuth.js";

const productRouter = express.Router();

productRouter.post(
  "/add",adminAuth,
  upload.fields([
    { name: "images1", maxCount: 1 },
    { name: "images2", maxCount: 1 },
    { name: "images3", maxCount: 1 },
    { name: "images4", maxCount: 1 },
  ]),
  addProduct
);

productRouter.post("/remove",adminAuth, removeProduct);

productRouter.post("/single", singleProduct);

productRouter.get("/list", listProduct);

export default productRouter;

import express from "express";
import {
  allOrders,
  placeOrder,
  updateStatus,
  userOrders,
} from "../controllers/orderController.js";
import authUser from "../middleware/Auth.js";
import adminAuth from "../middleware/adminAuth.js";

const orderRouter = express.Router();

// admin feature
orderRouter.get("/list", adminAuth, allOrders);   // changed to GET
orderRouter.post("/status", adminAuth, updateStatus);

// place order
orderRouter.post("/place", authUser, placeOrder);

// user
orderRouter.post("/userorders", authUser, userOrders);

export default orderRouter;

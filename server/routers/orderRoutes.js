import express from "express";
import {
  createOrder,
  getOrders,
  updateOrderItemStatus,
  completeOrdersByTable,
  deleteOrderItem,
} from "../controllers/orderController.js";

const router = express.Router();

router.post("/", createOrder);
router.get("/", getOrders);
router.put("/item-status/:orderId/:itemIndex", updateOrderItemStatus);
router.put("/table/:tableNumber/complete", completeOrdersByTable);
router.delete("/item/:orderId/:itemIndex", deleteOrderItem); // ✅ xoá món

export default router;

import Order from "../models/Order.js";

// ✅ Tạo đơn hàng (đã chuẩn hóa dữ liệu)
export const createOrder = async (req, res) => {
  try {
    const { userName, tableNumber, items } = req.body;

    const safeItems = items.map((item) => ({
      name: item.name || "Không tên",
      quantity: Number(item.quantity || 1),
      price: Number(item.price || 0),
      status: item.status || "pending",
    }));

    const order = new Order({
      userName,
      tableNumber,
      items: safeItems,
    });

    await order.save();
    res.json(order);
  } catch (err) {
    res.status(400).json({ message: "Lỗi tạo đơn hàng" });
  }
};

// ✅ Lấy toàn bộ đơn
export const getOrders = async (req, res) => {
  try {
    const orders = await Order.find();
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: "Lỗi lấy đơn hàng" });
  }
};

// ✅ Cập nhật trạng thái món
export const updateOrderItemStatus = async (req, res) => {
  const { orderId, itemIndex } = req.params;
  const { status } = req.body;

  try {
    const order = await Order.findById(orderId);
    if (!order || !order.items[itemIndex]) {
      return res.status(404).json({ message: "Không tìm thấy đơn" });
    }

    order.items[itemIndex].status = status;
    await order.save();
    res.json({ success: true, message: "Cập nhật thành công" });
  } catch (err) {
    res.status(500).json({ message: "Lỗi cập nhật trạng thái món" });
  }
};

// ✅ Thanh toán theo bàn
export const completeOrdersByTable = async (req, res) => {
  const { tableNumber } = req.params;

  try {
    const orders = await Order.find({ tableNumber, isPaid: false });

    if (!orders.length) {
      return res.status(404).json({ message: "Không tìm thấy đơn chưa thanh toán" });
    }

    let totalAmount = 0;
    for (const order of orders) {
      const total = order.items.reduce(
        (sum, item) => sum + Number(item.price || 0) * Number(item.quantity || 0),
        0
      );
      order.totalPrice = total;
      order.isPaid = true;
      await order.save();
      totalAmount += total;
    }

    res.json({ success: true, totalAmount });
  } catch (err) {
    res.status(500).json({ message: "Lỗi khi chốt thanh toán theo bàn" });
  }
};

// ✅ Xoá từng món trong đơn hàng
export const deleteOrderItem = async (req, res) => {
  const { orderId, itemIndex } = req.params;

  try {
    const order = await Order.findById(orderId);
    if (!order || !order.items[itemIndex]) {
      return res.status(404).json({ message: "Không tìm thấy món cần xoá" });
    }

    order.items.splice(itemIndex, 1);
    await order.save();
    res.json({ success: true, message: "Đã xoá món trong đơn hàng" });
  } catch (err) {
    res.status(500).json({ message: "Lỗi xoá món trong đơn hàng" });
  }
};

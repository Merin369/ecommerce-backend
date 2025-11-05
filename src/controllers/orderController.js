import Order from "../models/Order.js";
import Cart from "../models/Cart.js";

export const createOrder = async (req, res) => {
  const cart = await Cart.findOne({ userId: req.user.id }).populate("products.productId");
  if (!cart) return res.status(400).json({ message: "Cart not found" });
  const totalAmount = cart.products.reduce((acc, item) => acc + item.productId.price * item.quantity, 0);
  const order = await Order.create({ userId: req.user.id, products: cart.products, totalAmount });
  await Cart.deleteOne({ userId: req.user.id });
  res.json(order);
};

export const getOrders = async (req, res) => {
  const orders = await Order.find({ userId: req.user.id }).populate("products.productId");
  res.json(orders);
};
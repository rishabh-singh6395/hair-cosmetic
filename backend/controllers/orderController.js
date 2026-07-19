const Order = require('../models/Order');
const Cart = require('../models/Cart');
const asyncHandler = require('../utils/asyncHandler');

// @desc    Place new order
// @route   POST /api/orders
const createOrder = asyncHandler(async (req, res) => {
  const { orderItems, shippingAddress, paymentMethod } = req.body;

  if (!orderItems || orderItems.length === 0) {
    res.status(400);
    throw new Error('No order items');
  }

  const subtotal = orderItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const shipping = subtotal > 50 ? 0 : 5;
  const total = subtotal + shipping;

  const order = await Order.create({
    user: req.user._id,
    orderItems,
    shippingAddress,
    paymentMethod: paymentMethod || 'COD',
    subtotal,
    shipping,
    total,
  });

  // Reduce stock of each ordered product
  for (const item of orderItems) {
    const Product = require('../models/Product');
    const product = await Product.findById(item.product);
    if (product) {
      product.stock = Math.max(0, product.stock - item.quantity);
      await product.save();
    }
  }

  // Clear user's cart after order
  await Cart.findOneAndUpdate({ user: req.user._id }, { items: [] });

  res.status(201).json({ success: true, order });
});

// @desc    Get logged-in user's orders
// @route   GET /api/orders/my
const getMyOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find({ user: req.user._id })
    .populate('orderItems.product', 'name primaryImage')
    .sort({ createdAt: -1 });
  res.json({ success: true, orders });
});

// @desc    Get single order
// @route   GET /api/orders/:id
const getOrder = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id)
    .populate('user', 'name email')
    .populate('orderItems.product', 'name primaryImage');
  if (!order) { res.status(404); throw new Error('Order not found'); }

  // Ensure user can only see their own order (unless admin)
  if (order.user._id.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
    res.status(403);
    throw new Error('Not authorized to view this order');
  }

  res.json({ success: true, order });
});

// @desc    Get all orders (admin)
// @route   GET /api/orders
const getAllOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find()
    .populate('user', 'name email')
    .sort({ createdAt: -1 });
  res.json(orders);
});

// @desc    Update order status (admin)
// @route   PUT /api/orders/:id/status
const updateOrderStatus = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id);
  if (!order) { res.status(404); throw new Error('Order not found'); }

  if (req.body.orderStatus) {
    order.orderStatus = req.body.orderStatus;
    if (req.body.orderStatus === 'Delivered') {
      order.deliveredAt = Date.now();
    }
  }
  if (req.body.paymentStatus) {
    order.paymentStatus = req.body.paymentStatus;
    if (req.body.paymentStatus === 'Paid') {
      order.paidAt = Date.now();
    }
  }

  const updatedOrder = await order.save();
  const populated = await Order.findById(updatedOrder._id).populate('user', 'name email');
  res.json({ success: true, order: populated });
});

// @desc    Update order to delivered (admin)
// @route   PUT /api/orders/:id/deliver
const updateOrderToDelivered = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id);
  if (!order) { res.status(404); throw new Error('Order not found'); }

  order.orderStatus = 'Delivered';
  order.deliveredAt = Date.now();
  order.paymentStatus = 'Paid';
  order.paidAt = Date.now();

  const updatedOrder = await order.save();
  const populated = await Order.findById(updatedOrder._id).populate('user', 'name email');
  res.json(populated);
});

module.exports = { createOrder, getMyOrders, getOrder, getAllOrders, updateOrderStatus, updateOrderToDelivered };

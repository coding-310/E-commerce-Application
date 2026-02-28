import Orders from "../models/Orders.js";

export const fetchOrders = async (req, res) => {
  const userId = req.user._id;

  if (!userId) {
    return res.status(401).json({ message: "Unauthorized: user required." });
  }

  try {
    const orders = await Orders.find({ user: userId }).populate(
      "orderItems.product",
    );

    if (!orders) {
      return res.status(404).json({ message: "orders not found." });
    }
    return res.status(200).json(orders);
  } catch (error) {
    console.log("error at fetchOrders", error);
    return res
      .status(500)
      .json({ message: "Server error while fetching Products." });
  }
};

export const placeOrder = async (req, res) => {
  const { product, qty } = req.body;
  const userId = req.user._id;

  try {
    if (!userId) {
      return res.status(401).json({ message: "Unathorized: user required" });
    }

    const orderItems = { product: product._id, qty };
    const totalPrice = Number(product.afterDiscount * qty + 40);

    const newProduct = new Orders({
      user: userId,
      orderItems,
      totalPrice,
    });
    await newProduct.save();
    return res.status(201).json(newProduct);
  } catch (error) {
    console.log("error at placeOrder", error);
    return res.status(500).json({ message: "Server error during placeOrder" });
  }
};

import { useEffect } from "react";
import { orderStore } from "../store/orderStore";

function Orders() {
  const { orders, fetchOrders } = orderStore();

  useEffect(() => {
    fetchOrders();
  }, []);

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">My Orders</h1>
      {!orders || orders.length === 0 ? (
        <p className="text-gray-600">You have no orders yet.</p>
      ) : (
        <div className="space-y-6">
          {orders.map((order) => (
            <div
              className="border rounded-lg shadow-sm bg-white"
              key={order._id}
            >
              {/* Order Header  */}
              <div className="flex justify-between items-center mb-4 p-5 bg-gray-200">
                <div className="font-semibold">
                  <p>
                    Order ID:{" "}
                    <span className="text-gray-600 pl-2">{order._id}</span>
                  </p>
                  <p>
                    Order Date:{" "}
                    <span className="text-gray-500 pl-2">
                      {new Date(order.createdAt).toLocaleDateString()}
                    </span>
                  </p>
                </div>
                <div>Order will be delivered in 2 days</div>
              </div>

              {/* Order Data  */}
              <div className="divide-y px-5">
                <div className="flex items-center py-3">
                  <img
                    src={order.orderItems.product.image}
                    alt={order.orderItems.product.name}
                    className="w-60 object-cover rounded"
                  />
                  <div className="mx-6 w-2/3 justify-between text-blue-500">
                    <p className="font-bold text-lg">
                      {order.orderItems.product.name}
                    </p>
                    <div>
                      <span className="text-yellow-400 text-xl">★★★★★</span>
                      <span className="ml-2 text-md text-blue-500">
                        ({order.orderItems.product.rating})
                      </span>
                    </div>
                    <p className="font-medium text-md text-gray-800">
                      {order.orderItems.product.description}
                    </p>
                  </div>

                  {/* order bill  */}
                  <div className="w-1/3 flex flex-col justify-between text-md space-y-1">
                    <h2 className="font-bold text-lg">Order Summary</h2>
                    <div className="flex justify-between">
                      <p>Actual Price:</p>
                      <p>₹{order.orderItems.product.price}</p>
                    </div>
                    <div className="flex justify-between">
                      <p>Discount:</p>
                      <p className="text-red-500">
                        -{order.orderItems.product.discount}%
                      </p>
                    </div>
                    <div className="flex justify-between">
                      <p>Price after Discount:</p>
                      <p>{order.orderItems.product.afterDiscount}</p>
                    </div>
                    <div className="flex justify-between">
                      <p>Quantity:</p>
                      <p>{order.orderItems.qty}</p>
                    </div>
                    <div className="flex justify-between">
                      <p>Other Charges:</p>
                      <p>₹40</p>
                    </div>
                    <div className="flex justify-between pt-2 font-bold border-t-2">
                      <p>Total Price</p>
                      <p>₹{order.totalPrice}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Orders;

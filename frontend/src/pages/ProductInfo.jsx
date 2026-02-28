import { useState } from "react";
import { productStore } from "../store/productStore";
import { orderStore } from "../store/orderStore";

function ProductInfo() {
  const [qty, setQty] = useState(1);
  const { product } = productStore();
  const { placeOrder } = orderStore();

  const handlePlaceOrder = () => {
    const quantity = Number(qty) || 1;
    placeOrder({ product, qty: quantity });
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h2 className="text-3xl font-bold mb-6 uppercase">{product.category}</h2>
      <div>
        <div className="border rounded-lg shadow-sm bg-white p-5">
          {/* product  */}
          <div className="flex items-center space-x-6">
            <img
              src={product.image}
              alt={product.name}
              className="h-72 w-80 object-cover rounded"
            />
            <div className="flex-1 flex flex-col gap-2">
              <p className="font-semibold text-2xl">{product.name}</p>
              <div className="flex items-center">
                <span className="text-yellow-400 text-xl">★★★★★</span>
                <span className="ml-2 text-md text-blue-500">
                  ({product.rating})
                </span>
              </div>
              <div className="flex">
                <p className="pt-1 text-xl text-red-600">{product.discount}</p>
                <p className="ml-1">₹</p>
                <p className="font-semibold text-2xl">
                  {product.afterDiscount}
                </p>
              </div>
              <div className="flex gap-2">
                <p className="text-xl text-gray-500">Qty:</p>
                <input
                  type="number"
                  placeholder="1"
                  min={1}
                  value={qty}
                  onChange={(e) => setQty(e.target.value)}
                  className="border-2 p-1 w-20 border-black rounded-md font-semibold"
                />
              </div>
              <p className="font-medium text-md text-gray-800 ">
                {product.description}
              </p>
              <button
                className="px-4 py-2 text-md font-semibold bg-yellow-400 rounded hover:bg-yellow-500"
                onClick={handlePlaceOrder}
              >
                Buy Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductInfo;

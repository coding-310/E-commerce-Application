import { useNavigate } from "react-router-dom";
import { productStore } from "../store/productStore";

function ProductCard({ product }) {
  const { viewProduct } = productStore();
  const navigate = useNavigate();

  const handleFetch = async (productId) => {
    await viewProduct(productId);
    navigate(`/view-product/${productId}`);
  };
  return (
    <div className="bg-white rounded-lg shadow hover:shadow-lg transition duration-300 mb-4">
      {/* product image  */}
      <div className="h-30 flex items-center justify-center bg-gray-100 rounded-lg">
        <img
          src={product.image}
          alt={product.name}
          className="h-full object-cover p-4"
        />
      </div>
      {/* product detailes  */}
      <div className="p-4 space-y-2">
        {/* product Name  */}
        <h2 className="text-sm font-medium text-gray-800 line-clamp-1">
          {product.name}
        </h2>

        {/* product Rating  */}
        <div className="flex items-center">
          <span className="text-yellow-400 text-sm">★★★★★</span>
          <span className="ml-2 text-xs text-gray-500">({product.rating})</span>
        </div>

        {/* product Price  */}
        <div>
          <span className="text-lg font-semibold text-gray-900">
            {product.afterDiscount}
          </span>
          <span className="text-sm text-gray-500 line-through ml-2">
            ₹{product.price}
          </span>
        </div>
        <p className="text-xs text-green-600">Free delivery by Amazon</p>
        <button
          className="w-full bg-yellow-400 hover:bg-yellow-500 text-black text-sm font-medium py-2 rounded"
          onClick={() => handleFetch(product._id)}
        >
          view
        </button>
      </div>
    </div>
  );
}

export default ProductCard;

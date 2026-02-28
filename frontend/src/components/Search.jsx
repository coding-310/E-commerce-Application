import { productStore } from "../store/productStore";

function Search() {
  const { products } = productStore();

  if (products.length === 0) {
    return <div className="p-4">No products found for your search</div>;
  }
  return (
    <div className="p-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
      {products.map((product) => (
        <div key={product._id} className="bg-white p-4 rounded shadow">
          <img
            src={product.image}
            alt={product.name}
            className="h-40 w-full object-contain mb-2"
          />
          <h3 className="font-semibold">{product.name}</h3>
          <p className="text-sm text-gray-500">{product.category}</p>
          <p className="font-bold">{product.afterDiscount}</p>
        </div>
      ))}
    </div>
  );
}

export default Search;

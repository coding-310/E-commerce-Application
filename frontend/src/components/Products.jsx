import { productStore } from "../store/productStore";
import ProductCard from "./ProductCard";

function Products() {
  const { products } = productStore();
  return (
    <div className="grid grid-cols-2 gap-x-5 px-5 lg:grid-cols-5 md:grid-cols-3">
      {products.map((product) => (
        <ProductCard product={product} key={product._id} />
      ))}
    </div>
  );
}

export default Products;

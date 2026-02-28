import { useEffect, useState } from "react";
import Carousel from "../components/Carousel";
import Products from "../components/Products";
import { productStore } from "../store/productStore";
import { authStore } from "../store/authStore";

const HomePage = () => {
  const { products, fetchProducts } = productStore();

  const [current, setCurrent] = useState(0);

  const prevSlide = () => {
    setCurrent(current === 0 ? products.length - 1 : current - 1);
  };

  const nextSlide = () => {
    setCurrent(current === products.length - 1 ? 0 : current + 1);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  useEffect(() => {
    const interval = setInterval(nextSlide, 4000);
    return () => clearInterval(interval);
  }, [current]);

  return (
    <div>
      <button
        className="absolute left-8 top-1/4 text-black px-3 py-2 rounded-full hover:bg-white text-4xl"
        onClick={prevSlide}
      >
        ❮
      </button>
      <button
        className="absolute right-8 top-1/4 text-black px-3 py-2 rounded-full hover:bg-white text-4xl"
        onClick={nextSlide}
      >
        ❯
      </button>
      <div className="bg-linear-to-b from-yellow-200 to-gray-200">
        <Carousel
          products={products}
          current={current}
          setCurrent={setCurrent}
        />
        <Products />
      </div>
    </div>
  );
};

export default HomePage;

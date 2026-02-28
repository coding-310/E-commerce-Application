import { useEffect } from "react";
import { productStore } from "../store/productStore";

function Carousel({ products, current, setCurrent }) {
  return (
    <div className="w-full relative max-w-xl mx-auto overflow-hidden rounded-sm mb-4">
      {/* Slides  */}
      <div
        className="flex transition-transform duration-700 ease-in-out"
        style={{ transform: `translateX(-${current * 100}%)` }}
      >
        {products.map((slide, idx) => (
          <div className="w-full flex flex-row shrink-0" key={slide._id || idx}>
            <div className="w-70 pt-7 space-y-2">
              <h2 className="text-lg font-bold text-black">{slide.name}</h2>
              {/* Rating  */}
              <div className="flex items-center text-lg">
                <span className="text-yellow-400">★★★★★</span>
                <span className="ml-2 text-gray-500">({slide.rating})</span>
              </div>
              {/* Price  */}
              <div>
                <span className="text-2xl font-extrabold text-black">
                  {slide.afterDiscount}
                </span>
                <span className="text-sm text-gray-500 line-through ml-2">
                  {slide.price}
                </span>
              </div>
              <p className="text-xs text-green-600 mt-1">
                Free delivery by E-commerce
              </p>
            </div>
            <div className="w-80">
              <img
                src={slide.image}
                alt={slide.name}
                className="w-full h-65 object-contain"
              />
            </div>
          </div>
        ))}
      </div>
      {/* dots  */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
        {products.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`w-3 h-3 rounded-full ${current === index ? "bg-white" : "bg-white/50"}`}
          />
        ))}
      </div>
    </div>
  );
}

export default Carousel;

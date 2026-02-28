import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { productStore } from "../store/productStore";

function Navbar() {
  const [searchText, setSearchText] = useState("");
  const { search } = productStore();
  const navigate = useNavigate();

  const handleSearch = async () => {
    const text = searchText.trim();
    await search(text);
    navigate("/search");
  };

  return (
    <div>
      <div className="max-w-full mx-auto px-4 sm:px-6 lg:px-8 bg-gray-800">
        <div className="flex justify-between items-center h-16">
          <Link to="/">
            <span className="text-2xl text-yellow-500 font-bold">
              E-commerce
            </span>
          </Link>
          <div className="flex-1 md:block mx-8 hidden lg:px-8">
            <div className="relative">
              <input
                type="text"
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                placeholder="search products & categories"
                className="w-full border border-gray-300 rounded-md focus:outline-none focus:ring-2  focus:ring-yellow-500 text-sm py-2 px-4 bg-white"
              />
              <button
                className="bg-yellow-500 text-sm absolute right-0 top-0 bottom-0 px-4 rounded-r-md font-medium"
                onClick={() => handleSearch()}
              >
                Search
              </button>
            </div>
          </div>
          <div className="flex items-center space-x-7 text-white text-sm font-medium">
            <Link to="/add-product" className="hover:text-yellow-500">
              Add Product
            </Link>
            <Link to="/profile" className="hover:text-yellow-500">
              Profile
            </Link>
            <Link to="/orders" className="hover:text-yellow-500">
              Orders
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Navbar;

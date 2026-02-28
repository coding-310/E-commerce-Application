import { useState } from "react";
import { productStore } from "../store/productStore";

const AddProductPage = () => {
  const [product, setProduct] = useState({
    name: "",
    description: "",
    price: null,
    discount: null,
    category: "",
    image: "",
  });

  const { addProduct } = productStore();

  const handleChange = (e) => {
    setProduct({ ...product, [e.target.name]: e.target.value });
  };

  const uploadImage = (e) => {
    const file = e.target.files[0];
    if (!file) return console.log("file required.");
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      setProduct((prev) => ({ ...prev, image: reader.result }));
    };
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await addProduct(product);
      setProduct({
        name: "",
        description: "",
        price: null,
        discount: null,
        category: "",
        image: "",
      });
    } catch (error) {
      console.error("Add Product error", error);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900 text-white">
      <form
        onSubmit={handleSubmit}
        className="bg-gray-800 p-8 rounded-xl w-full max-w-md shadow-lg space-y-4"
      >
        <h2 className="text-2xl font-bold mb-6 text-center">Add New Product</h2>
        <input
          type="text"
          name="name"
          placeholder="Product Name"
          value={product.name}
          onChange={handleChange}
          required
          className="w-full p-2 bg-gray-700 outline-none rounded"
        />
        <textarea
          name="description"
          placeholder="Product Description"
          value={product.description}
          onChange={handleChange}
          required
          className="w-full p-2 bg-gray-700 outline-none rounded"
        />
        <input
          type="number"
          name="price"
          placeholder="Product Price"
          value={product.price}
          onChange={handleChange}
          required
          className="w-full p-2 bg-gray-700 outline-none rounded"
        />
        <input
          type="number"
          name="discount"
          placeholder="discount"
          value={product.discount}
          onChange={handleChange}
          required
          className="w-full p-2 bg-gray-700 outline-none rounded"
        />
        <input
          type="text"
          name="category"
          placeholder="Category"
          value={product.category}
          onChange={handleChange}
          required
          className="w-full p-2 bg-gray-700 outline-none rounded"
        />
        <input
          type="file"
          name="image"
          accept="image/*"
          onChange={uploadImage}
          className="w-full p-2 bg-gray-700 outline-none rounded"
        />
        <button
          type="submit"
          className="w-full bg-green-600 hover:bg-green-700 transition p-2 rounded font-semibold"
        >
          Add Product
        </button>
      </form>
    </div>
  );
};

export default AddProductPage;

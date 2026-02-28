import { Routes, Route, Navigate } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { useEffect } from "react";
import { authStore } from "./store/authStore";

import Navbar from "./components/Navbar";
import HomePage from "./pages/HomePage";
import SignupPage from "./pages/SignupPage";
import SigninPage from "./pages/SigninPage";
import ProfilePage from "./pages/ProfilePage";
import AddProductPage from "./pages/AddProductPage";
import ProductInfo from "./pages/ProductInfo";
import Orders from "./pages/Orders";
import Search from "./components/Search";

function App() {
  const { authUser, checkAuth } = authStore();

  useEffect(() => {
    checkAuth();
  }, []);

  return (
    <div>
      {authUser && <Navbar />}
      <Routes>
        <Route
          path="/"
          element={authUser ? <HomePage /> : <Navigate to="/signin" />}
        />
        <Route
          path="/signup"
          element={!authUser ? <SignupPage /> : <Navigate to="/" />}
        />
        <Route
          path="/signin"
          element={!authUser ? <SigninPage /> : <Navigate to="/" />}
        />
        <Route
          path="/profile"
          element={authUser ? <ProfilePage /> : <Navigate to="/signin" />}
        />
        <Route
          path="/add-product"
          element={authUser ? <AddProductPage /> : <Navigate to="/signin" />}
        />
        <Route
          path="/view-product/:id"
          element={authUser ? <ProductInfo /> : <Navigate to="/signin" />}
        />
        <Route
          path="/orders"
          element={authUser ? <Orders /> : <Navigate to="/signin" />}
        />
        <Route
          path="/search"
          element={authUser ? <Search /> : <Navigate to="/signin" />}
        />
      </Routes>
      <Toaster />
    </div>
  );
}

export default App;

import { Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Shop from "./pages/Shop";
import ShopCategory from "./pages/ShopCategory";
import Login from "./pages/LoginSignUp";
import Cart from "./pages/Cart";
import Product from "./pages/Product";
import AdminDashboard from "./pages/AdminDashboard";

// import Banners from Assest Folder
import banner_men from "./assets/banner_mens.png";
import banner_women from "./assets/banner_women.png";
import banner_kids from "./assets/banner_kids.png";

export default function App() {
  const location = useLocation();
  const hideNavbar = location.pathname === "/login";
  return (
    <>
      {!hideNavbar && <Navbar />}
      <Routes>
        <Route path="/" element={<Shop />} />
        <Route
          path="/men"
          element={<ShopCategory category="men" banner={banner_men} />}
        />
        <Route
          path="/women"
          element={<ShopCategory category="women" banner={banner_women} />}
        />
        <Route
          path="/kids"
          element={<ShopCategory category="kid" banner={banner_kids} />}
        />
        <Route path="/login" element={<Login />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/product/:id" element={<Product />} />
        <Route path="/dashboard" element={<AdminDashboard />} /> {/* NEW */}
      </Routes>
    </>
  );
}

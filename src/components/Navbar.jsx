import { useState } from "react";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import LocalGroceryStoreIcon from "@mui/icons-material/LocalGroceryStore";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import logo from "../assets/logo.png";

import { Link } from "react-router-dom";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState("shop");

  return (
    <Box className="bg-black text-white ">
      <Toolbar className="flex justify-between items-center w-[80%] mx-auto py-4">
        {/* Logo + Brand */}
        <Link to="/">
          <div
            className="flex items-center space-x-3"
            onClick={() => setMenu("shop")}
          >
            <img src={logo} className="w-12 h-12" alt="logo" />
            <h1
              className="text-xl font-bold"
              style={{ fontFamily: "Static, Arial, sans-serif" }}
            >
              Markoni
            </h1>
          </div>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-10">
          <Link
            to="/"
            className={`cursor-pointer hover:text-gray-300 ${
              menu === "shop"
                ? "decoration-solid underline decoration-orange-600 underline-offset-6 pb-2"
                : ""
            }`}
            onClick={() => setMenu("shop")}
          >
            Shop
          </Link>
          <Link
            to="/men"
            className={`cursor-pointer hover:text-gray-300 ${
              menu === "men"
                ? "decoration-solid underline decoration-orange-600 underline-offset-6 pb-2"
                : ""
            }`}
            onClick={() => setMenu("men")}
          >
            Men
          </Link>
          <Link
            to="/women"
            className={`cursor-pointer hover:text-gray-300 ${
              menu === "women"
                ? "decoration-solid underline decoration-orange-600 underline-offset-6 pb-2"
                : ""
            }`}
            onClick={() => setMenu("women")}
          >
            Women
          </Link>
          <Link
            to="/kids"
            className={`cursor-pointer hover:text-gray-300 ${
              menu === "kids"
                ? "decoration-solid underline decoration-orange-600 underline-offset-6 pb-2"
                : ""
            }`}
            onClick={() => setMenu("kids")}
          >
            Kids
          </Link>
        </div>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center space-x-6">
          <Link
            to="/login"
            className="  p-2 px-4 rounded-full hover:bg-orange-600 transition w-28 text-center"
          >
            Login
          </Link>
          <Link to="/cart">
            <LocalGroceryStoreIcon />
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <div className="md:hidden">
          {open ? (
            <CloseIcon
              onClick={() => setOpen(false)}
              className="cursor-pointer"
            />
          ) : (
            <MenuIcon
              onClick={() => setOpen(true)}
              className="cursor-pointer"
            />
          )}
        </div>
      </Toolbar>

      {/* Mobile Dropdown Menu */}
      {open && (
        <div className="md:hidden flex flex-col items-center space-y-6 py-6 bg-gray-900">
          <Link to="/">
            <h2
              className="cursor-pointer hover:text-gray-300"
              onClick={() => setOpen(false)}
            >
              Shop
            </h2>
          </Link>
          <Link to="/men">
            <h2
              className="cursor-pointer hover:text-gray-300"
              onClick={() => setOpen(false)}
            >
              Men
            </h2>
          </Link>
          <Link to="women">
            <h2
              className="cursor-pointer hover:text-gray-300"
              onClick={() => setOpen(false)}
            >
              Women
            </h2>
          </Link>
          <Link to="kids">
            <h2
              className="cursor-pointer hover:text-gray-300"
              onClick={() => setOpen(false)}
            >
              Kids
            </h2>
          </Link>
          <Link to="/login">
            <button
              className="border border-white p-2 px-4 rounded-full hover:bg-white hover:text-black transition"
              onClick={() => setOpen(false)}
            >
              Login
            </button>
          </Link>
          <Link to="cart">
            <LocalGroceryStoreIcon onClick={() => setOpen(false)} />
          </Link>
        </div>
      )}
    </Box>
  );
}

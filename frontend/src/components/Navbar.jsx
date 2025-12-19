import { useState, useEffect } from "react";
import { FaShoppingCart, FaUser, FaBars, FaTimes, FaHeart, FaSearch, FaSignOutAlt } from "react-icons/fa";
import { Routes, Route, Link } from 'react-router-dom';

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const [email, setEmail] = useState(null);
  const [role, setRole] = useState(null);

  useEffect(() => {
    setEmail(localStorage.getItem("userEmail"));
    setRole(localStorage.getItem("role"));
  }, [])

  return (
    <nav className="shadow-sm border-b sticky top-0 z-50 bg-white">
      <div className="max-w-7xl mx-auto px-6 py-3 flex justify-between items-center">

        {/* Logo */}
        <div className="text-2xl font-bold text-gray-900">
          <span className="text-green-600">Simply</span> Clone
        </div>

        {/* Search Bar */}
        <div className="hidden md:flex items-center border rounded-full px-4 py-2 w-72">
          <FaSearch className="text-gray-500" />
          <input
            type="text"
            placeholder="Search products..."
            className="ml-2 outline-none w-full"
          />
        </div>

        {/* Right Icons */}
        <div className="hidden md:flex items-center space-x-6 text-gray-700">
          <FaHeart className="cursor-pointer hover:text-green-600" />
          <FaShoppingCart className="cursor-pointer hover:text-green-600" />
        </div>
        { email ? (
          <div className="flex items-center gap-3">
            <span>
              {role === "admin" ? "Admin" : "Hi"}, {email}
            </span>
            <button onClick={() => {
              localStorage.clear();
              window.location.href = "/";
            }}>
              <FaSignOutAlt className="text-xl cursor-pointer hover:text-red-500" />
            </button>
          </div>
        ) : (
          <Link to="/admin/login"><FaUser className="cursor-pointer hover:text-green-600" /></Link>
        )}

        {/* Mobile Menu Icon */}
        <div className="md:hidden text-2xl cursor-pointer" onClick={() => setOpen(!open)}>
          {open ? <FaTimes /> : <FaBars />}
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-white px-6 pb-4 space-y-4">
          <input
            type="text"
            className="border w-full px-3 py-2 rounded-md"
            placeholder="Search..."
          />
          <div className="flex flex-col space-y-4 text-gray-700">
            <a href="">Home</a>
            <a href="">Products</a>
            <a href="">Categories</a>
            <a href="">Contact</a>
          </div>
        </div>
      )}
    </nav>
  );
}

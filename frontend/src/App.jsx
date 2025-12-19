import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from './pages/Home';
import Product from './pages/Product';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import AdminDashboard from './pages/Admin/Dashboard';
import CreateProduct from './pages/Admin/CreateProduct';
import ProductList from './pages/Admin/ProductList';
import EditProduct from './pages/Admin/EditProduct';
import AdminLayout from './pages/Admin/AdminLayout';
import AdminLogin from './pages/Admin/AdminLogin';
import Signup from './pages/Auth/Signup';
import AdminRoute from "./routes/AdminRoute";
import UserRoute from "./routes/UserRoute";

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* ⚠️ Header unchanged */}
      <header style={{ padding: 12, borderBottom: '1px solid #ddd' }}>
        <Link to="/">Simply Clone</Link> |{" "}
        <Link to="/cart">Cart</Link> |{" "}
        <Link to="/admin">LogIn</Link>
      </header>

      <main className="flex-grow p-5">
        <Routes>
          {/* PUBLIC ROUTES */}
          <Route path="/" element={<Home />} />
          <Route path="/product/:id" element={<Product />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/admin/login" element={<AdminLogin />} />

          {/* 🔐 PROTECTED ADMIN ROUTES */}
          <Route
            path="/cart"
            element={
              <UserRoute>
                <Cart />
              </UserRoute>
            }
          />
          <Route
            path="/admin"
            element={
              <AdminRoute>
                <AdminLayout />
              </AdminRoute>
            }
          >
            <Route index element={<AdminDashboard />} />
            <Route path="productlist" element={<ProductList />} />
            <Route path="createproduct" element={<CreateProduct />} />
            <Route path="products/:id/edit" element={<EditProduct />} />
          </Route>
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

import { Link, useLocation } from "react-router-dom";
import LogoutButton from "./LogoutButton";

export default function Sidebar() {
  const { pathname } = useLocation();

  const linkClass = (path) =>
    `block px-3 py-2 rounded-lg transition ${
      pathname === path
        ? "bg-green-600 text-white"
        : "text-gray-300 hover:bg-gray-800 hover:text-white"
    }`;

  return (
    <aside className="w-64 bg-gray-900 text-white flex flex-col p-5">
      <h2 className="text-xl font-bold mb-8 text-center">
        Admin Panel
      </h2>

      <nav className="space-y-2 flex-1">
        <Link to="/admin" className={linkClass("/admin")}>
          Dashboard
        </Link>

        <Link to="/admin/productlist" className={linkClass("/admin/productlist")}>
          Products
        </Link>

        <Link to="/admin/createproduct" className={linkClass("/admin/createproduct")}>
          Add Product
        </Link>

        <Link to="/admin/orders" className={linkClass("/admin/orders")}>
          Orders
        </Link>

        <Link to="/admin/users" className={linkClass("/admin/users")}>
          Users
        </Link>
      </nav>

      {/* Logout at bottom */}
      <div className="border-t border-gray-700 pt-4">
        <LogoutButton />
      </div>
    </aside>
  );
}

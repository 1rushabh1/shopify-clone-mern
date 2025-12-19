import Sidebar from "../../components/admin/Sidebar";
import { Outlet } from "react-router-dom";

export default function AdminLayout() {
  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar />
      <div className="flex-1 p-6">
        <div className="bg-white rounded-xl shadow-sm p-6 min-h-full">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
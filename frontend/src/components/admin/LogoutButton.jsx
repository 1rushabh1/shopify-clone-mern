import { useNavigate } from "react-router-dom";
import { LogOut } from "lucide-react";

export default function LogoutButton() {
  const navigate = useNavigate();

  const logoutHandler = () => {
    const confirmLogout = window.confirm("Are you sure you want to logout?");
    if (!confirmLogout) return;

    localStorage.clear();
    navigate("/admin/login");
  };

  return (
    <button
      onClick={logoutHandler}
      className="flex items-center gap-3 w-full px-4 py-2 mt-4
                 text-red-600 hover:bg-red-50 rounded-lg
                 transition font-medium"
    >
      <LogOut size={18} />
      Logout
    </button>
  );
}

import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

export default function Topbar() {
  const { logout, user } = useContext(AuthContext);

  return (
    <div className="bg-white shadow px-6 py-3 flex justify-between items-center">
      <h2 className="font-semibold text-lg">Admin Dashboard</h2>

      <div className="flex items-center gap-4">
        <span className="text-gray-600 text-sm">
          {user?.name || "Admin"}
        </span>
        <button
          onClick={logout}
          className="text-sm bg-red-500 text-white px-3 py-1 rounded"
        >
          Logout
        </button>
      </div>
    </div>
  );
}

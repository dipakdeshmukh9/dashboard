
import { NavLink } from "react-router-dom";
import { Home, Calendar, ClipboardList, Clock, BarChart2, Settings, LogOut } from "lucide-react";

export default function Sidebar() {
  const navItems = [
    { name: "Dashboard", icon: <Home size={18} />, path: "/dashboard" },
    { name: "Attendance", icon: <Calendar size={18} />, path: "/attendance" },
    { name: "Assignments", icon: <ClipboardList size={18} />, path: "/assignments" },
    { name: "Timetable", icon: <Clock size={18} />, path: "/timetable" },
    { name: "Marks", icon: <BarChart2 size={18} />, path: "/marks" },
  ];

  return (
    <aside className="fixed left-0 top-0 h-full w-64 bg-white shadow-md border-r flex flex-col justify-between">
      <div>
        <div className="flex items-center gap-2 p-5 border-b">
          <div className="w-8 h-8 bg-purple-600 rounded-full" />
          <h2 className="text-lg font-semibold text-purple-700">Quantumflux</h2>
        </div>

        <nav className="flex flex-col gap-1 mt-4 px-3">
          {navItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2 rounded-md text-sm ${
                  isActive
                    ? "bg-purple-100 text-purple-700 font-medium"
                    : "text-gray-600 hover:bg-gray-100"
                }`
              }
            >
              {item.icon}
              {item.name}
            </NavLink>
          ))}
        </nav>
      </div>

      <div className="p-3 border-t">
        <NavLink
          to="/settings"
          className="flex items-center gap-3 px-3 py-2 rounded-md text-sm text-gray-600 hover:bg-gray-100"
        >
          <Settings size={18} /> Settings
        </NavLink>
        <button className="flex items-center gap-3 px-3 py-2 w-full rounded-md text-sm text-red-500 hover:bg-red-50 mt-2">
          <LogOut size={18} /> Logout
        </button>
      </div>
    </aside>
  );
}

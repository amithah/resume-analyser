import {
  BarChart3,
  FileClock,
  LayoutDashboard,
  LogOut,
  Settings,
  Upload,
  X,
} from "lucide-react";
import { NavLink } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

type SidebarProps = {
  mobileOpen: boolean;
  onMobileClose: () => void;
};

const navigation = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Analyze resume", href: "/analyze", icon: Upload },
  { name: "History", href: "/history", icon: FileClock },
  { name: "Settings", href: "/settings", icon: Settings },
];

export default function Sidebar({
  mobileOpen,
  onMobileClose,
}: SidebarProps) {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const handleLogout = () => {
    logout();
    onMobileClose();
    navigate("/login", { replace: true });
  };
  const content = (
    <>
      <div className="flex h-16 items-center border-b border-slate-200 px-5">
        <NavLink
          to="/dashboard"
          className="flex items-center gap-2 font-semibold text-slate-950"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-600 text-white">
            <BarChart3 className="h-4 w-4" />
          </span>
          ResumeAI
        </NavLink>
        <button
          type="button"
          aria-label="Close navigation"
          onClick={onMobileClose}
          className="ml-auto rounded-md p-2 text-slate-500 hover:bg-slate-100 lg:hidden"
        >
          <X className="h-5 w-5" />
        </button>
      </div>
      <nav className="flex-1 space-y-1 p-3">
        {navigation.map((item) => (
          <NavLink
            key={item.href}
            to={item.href}
            onClick={onMobileClose}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                isActive
                  ? "bg-brand-50 text-brand-700"
                  : "text-slate-600 hover:bg-slate-100 hover:text-slate-950"
              }`
            }
          >
            <item.icon className="h-[18px] w-[18px]" />
            {item.name}
          </NavLink>
        ))}
      </nav>
      <div className="border-t border-slate-200 p-3">
        <button
          type="button"
          onClick={handleLogout}
          className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-100"
        >
          <LogOut className="h-[18px] w-[18px]" />
          Logout
        </button>
      </div>
    </>
  );

  return (
    <>
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-[248px] flex-col border-r border-slate-200 bg-white lg:flex">
        {content}
      </aside>
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            aria-label="Close navigation overlay"
            className="absolute inset-0 bg-slate-950/30"
            onClick={onMobileClose}
          />
          <aside className="absolute inset-y-0 left-0 flex w-[280px] flex-col bg-white shadow-xl">
            {content}
          </aside>
        </div>
      )}
    </>
  );
}

import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  GraduationCap,
  Ticket,
  QrCode,
  ClipboardCheck,
  FileBarChart,
  Settings,
} from "lucide-react";

import { useAuth } from "../../features/auth/context/AuthContext";

const menus = [
  {
    icon: LayoutDashboard,
    label: "Dashboard",
    path: "/dashboard",
  },
  {
    icon: Users,
    label: "Data Wali",
    path: "/dashboard/guardians",
  },
  {
    icon: GraduationCap,
    label: "Data Murid",
    path: "/dashboard/students",
  },
  {
    icon: Ticket,
    label: "Undangan",
    path: "/dashboard/invitations",
  },
  {
    icon: QrCode,
    label: "QR Scanner",
    path: "/dashboard/scanner",
  },
  {
    icon: ClipboardCheck,
    label: "Kehadiran",
    path: "/dashboard/attendance",
  },
  {
    icon: FileBarChart,
    label: "Laporan",
    path: "/dashboard/reports",
  },
  {
    icon: Settings,
    label: "Pengaturan",
    path: "/dashboard/settings",
  },
];

export default function Sidebar() {
  const { user } = useAuth();

  return (
    <aside
      className="
        hidden
        lg:flex
        fixed
        inset-y-0
        left-0
        z-40
        w-[280px]
        flex-col
        overflow-hidden
        bg-primary
        text-white
        shadow-2xl
      "
    >
      {/* ========================= */}
      {/* Logo */}
      {/* ========================= */}

      <div className="border-b border-white/10 px-8 py-8">
        <h1 className="text-3xl font-bold tracking-tight">
          Panggung Kreasi
        </h1>

        <p className="mt-2 text-sm text-white/60">
          Madinatul 'Ulum Sukabumi
        </p>
      </div>

      {/* ========================= */}
      {/* Navigation */}
      {/* ========================= */}

      <nav
        className="
          flex-1
          overflow-y-auto
          px-5
          py-5
          space-y-2

          scrollbar-thin
          scrollbar-track-transparent
          scrollbar-thumb-white/20
          hover:scrollbar-thumb-white/40
        "
      >
        {menus.map((menu) => (
          <NavLink
            key={menu.path}
            to={menu.path}
            end={menu.path === "/dashboard"}
          >
            {({ isActive }) => (
              <div
                className={`
                  group
                  relative
                  flex
                  items-center
                  gap-4
                  rounded-2xl
                  px-5
                  py-4
                  overflow-hidden

                  transition-all
                  duration-300
                  ease-out

                  ${
                    isActive
                      ? "bg-white text-primary shadow-lg"
                      : "text-white hover:bg-white/10 hover:translate-x-2"
                  }
                `}
              >
                {/* Active Indicator */}

                <span
                  className={`
                    absolute
                    left-0
                    top-2
                    bottom-2
                    w-1
                    rounded-r-full
                    bg-accent

                    transition-all
                    duration-300

                    ${
                      isActive
                        ? "opacity-100 scale-y-100"
                        : "opacity-0 scale-y-50"
                    }
                  `}
                />

                {/* Icon */}

                <menu.icon
                  size={21}
                  className={`
                    shrink-0
                    transition-all
                    duration-300

                    ${
                      isActive
                        ? "scale-110"
                        : "group-hover:scale-110"
                    }
                  `}
                />

                {/* Text */}

                <span
                  className={`
                    text-[16px]
                    font-medium
                    tracking-wide

                    transition-all
                    duration-300
                  `}
                >
                  {menu.label}
                </span>
              </div>
            )}
          </NavLink>
        ))}
      </nav>

      {/* ========================= */}
      {/* Footer */}
      {/* ========================= */}

      <div className="border-t border-white/10 p-6">
        <div className="space-y-1">
          <p className="text-lg font-semibold">
            {user?.name ?? "Administrator"}
          </p>

          <p className="text-sm text-white/60">
            {user?.email ?? "-"}
          </p>
        </div>
      </div>
    </aside>
  );
}
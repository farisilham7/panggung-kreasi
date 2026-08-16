import {
  LayoutDashboard,
  Users,
  GraduationCap,
  Ticket,
  QrCode,
  ClipboardCheck,
  FileBarChart,
  Settings,
  X,
} from "lucide-react";

import { useAuth } from "../../features/auth/context/AuthContext";

const menus = [
  { icon: LayoutDashboard, label: "Dashboard" },
  { icon: Users, label: "Data Wali" },
  { icon: GraduationCap, label: "Data Murid" },
  { icon: Ticket, label: "Undangan" },
  { icon: QrCode, label: "QR Scanner" },
  { icon: ClipboardCheck, label: "Kehadiran" },
  { icon: FileBarChart, label: "Laporan" },
  { icon: Settings, label: "Pengaturan" },
];

interface MobileSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function MobileSidebar({
  isOpen,
  onClose,
}: MobileSidebarProps) {
  const { user } = useAuth();

  return (
    <>
      {/* Backdrop */}
      <div
        onClick={onClose}
        className={`
          fixed
          inset-0
          z-40
          bg-black/40
          backdrop-blur-sm
          transition-opacity
          duration-300
          lg:hidden

          ${
            isOpen
              ? "opacity-100 visible"
              : "opacity-0 invisible"
          }
        `}
      />

      {/* Drawer */}
      <aside
        className={`
          fixed
          inset-y-0
          left-0
          z-50
          flex
          w-[280px]
          flex-col
          bg-primary
          text-white
          shadow-2xl
          transition-transform
          duration-300
          ease-in-out
          lg:hidden

          ${
            isOpen
              ? "translate-x-0"
              : "-translate-x-full"
          }
        `}
      >
        {/* Logo */}
        <div className="flex items-start justify-between border-b border-white/10 p-8">

          <div>
            <h1 className="text-2xl font-bold">
              Panggung Kreasi
            </h1>

            <p className="mt-2 text-sm opacity-70">
              Madinatul 'Ulum Sukabumi
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="
              rounded-lg
              p-2
              transition
              hover:bg-white/10
            "
          >
            <X size={22} />
          </button>

        </div>

        {/* Menu */}
        <nav className="flex-1 space-y-2 overflow-y-auto p-5">

          {menus.map((menu) => (
            <button
              key={menu.label}
              type="button"
              onClick={onClose}
              className="
                flex
                w-full
                items-center
                gap-3
                rounded-xl
                px-4
                py-3
                transition
                hover:bg-white/10
              "
            >
              <menu.icon size={20} />

              <span>
                {menu.label}
              </span>
            </button>
          ))}

        </nav>

        {/* Footer */}
        <div className="border-t border-white/10 p-6">

          <p className="font-semibold">
            {user?.name ?? "Administrator"}
          </p>

          <p className="mt-1 text-sm opacity-70">
            {user?.email ?? "-"}
          </p>

        </div>
      </aside>
    </>
  );
}
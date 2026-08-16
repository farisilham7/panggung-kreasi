import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { LogOut, User } from "lucide-react";
import toast from "react-hot-toast";

import Card from "../../../components/ui/Card/Card";
import Button from "../../../components/ui/Button";

import { useAuth } from "../../auth/context/AuthContext";

export default function SettingsPage() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const handleLogout = async () => {
    try {
      setIsLoggingOut(true);
      await logout();
      toast.success("Berhasil keluar.");
      navigate("/", { replace: true });
    } finally {
      setIsLoggingOut(false);
    }
  };

  return (
    <div className="space-y-10 animate-[fadeIn_.35s_ease]">
      <div className="space-y-3">
        <h1 className="text-4xl md:text-5xl xl:text-6xl font-bold tracking-tight text-primary">
          Pengaturan
        </h1>

        <p className="text-lg leading-relaxed text-text-secondary">
          Profil panitia dan pengaturan akun.
        </p>
      </div>

      {/* Profil */}
      <Card className="max-w-xl space-y-6 p-8">
        <div className="flex items-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-primary">
            <User size={28} />
          </div>

          <div>
            <h2 className="text-xl font-bold text-primary">
              {user?.name ?? "Administrator"}
            </h2>
            <p className="text-text-secondary">{user?.email ?? "-"}</p>
          </div>
        </div>

        <div className="space-y-4 border-t border-border pt-6">
          <div>
            <label className="mb-2 block text-sm font-semibold text-text-secondary">
              Nama
            </label>
            <input
              disabled
              value={user?.name ?? ""}
              className="w-full rounded-2xl border border-border bg-secondary/40 px-5 py-3 text-text-secondary outline-none"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-text-secondary">
              Email
            </label>
            <input
              disabled
              value={user?.email ?? ""}
              className="w-full rounded-2xl border border-border bg-secondary/40 px-5 py-3 text-text-secondary outline-none"
            />
          </div>
        </div>

        <div className="border-t border-border pt-6">
          <Button
            variant="outline"
            onClick={handleLogout}
            disabled={isLoggingOut}
            className="w-full justify-center gap-2"
          >
            <LogOut size={18} />
            {isLoggingOut ? "Memproses..." : "Keluar"}
          </Button>
        </div>
      </Card>
    </div>
  );
}

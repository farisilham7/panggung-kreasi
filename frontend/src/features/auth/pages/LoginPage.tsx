import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { Lock, Mail, LogIn } from "lucide-react";
import toast from "react-hot-toast";

import Button from "../../../components/ui/Button";
import { useAuth } from "../context/AuthContext";

export default function LoginPage() {
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (isAuthenticated) {
    navigate("/dashboard", { replace: true });
    return null;
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!email.trim() || !password.trim()) {
      setError("Email dan kata sandi wajib diisi.");
      return;
    }

    try {
      setIsSubmitting(true);
      await login({ email, password });
      toast.success("Berhasil masuk.");
      navigate("/dashboard", { replace: true });
    } catch {
      setError("Email atau kata sandi salah.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4">
      <div className="w-full max-w-md space-y-8 rounded-3xl bg-white p-10 shadow-xl">
        <div className="space-y-2 text-center">
          <h1 className="text-3xl font-bold text-primary">Panggung Kreasi</h1>
          <p className="text-text-secondary">Masuk sebagai panitia untuk melanjutkan</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="mb-2 block font-semibold text-primary">Email</label>

            <div className="relative">
              <Mail
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@panggungkreasi.id"
                autoFocus
                className="w-full rounded-2xl border border-border py-3 pl-12 pr-4 outline-none transition-all duration-300 focus:border-primary focus:ring-4 focus:ring-primary/10"
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block font-semibold text-primary">Kata Sandi</label>

            <div className="relative">
              <Lock
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-2xl border border-border py-3 pl-12 pr-4 outline-none transition-all duration-300 focus:border-primary focus:ring-4 focus:ring-primary/10"
              />
            </div>
          </div>

          {error && <p className="text-sm font-medium text-red-500">{error}</p>}

          <Button
            type="submit"
            disabled={isSubmitting}
            className="w-full justify-center gap-2"
          >
            <LogIn size={18} />
            {isSubmitting ? "Memproses..." : "Masuk"}
          </Button>
        </form>
      </div>
    </div>
  );
}

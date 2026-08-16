import { AuthProvider } from "../../features/auth/context/AuthContext";

type Props = {
  children: React.ReactNode;
};

export default function AppProvider({ children }: Props) {
  return <AuthProvider>{children}</AuthProvider>;
}

import {
  Users,
  UserCheck,
  Ticket,
  ClipboardCheck,
} from "lucide-react";

export const dashboardStats = [
  {
    title: "Undangan",
    value: 250,
    subtitle: "Total undangan",
    icon: Ticket,
  },

  {
    title: "Hadir",
    value: 180,
    subtitle: "Sudah hadir",
    icon: UserCheck,
  },

  {
    title: "Belum Hadir",
    value: 70,
    subtitle: "Belum melakukan scan",
    icon: Users,
  },

  {
    title: "Kehadiran",
    value: "72%",
    subtitle: "Persentasee",
    icon: ClipboardCheck,
  },
];
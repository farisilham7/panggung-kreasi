import { Bell, Menu } from "lucide-react";

interface HeaderProps {
  onMenuClick: () => void;
}

export default function Header({
  onMenuClick,
}: HeaderProps) {
  return (
    <header
      className="
        sticky
        top-0
        z-30
        flex
        h-[72px]
        items-center
        justify-between
        border-b
        border-border
        bg-white/90
        px-6
        backdrop-blur
        md:px-8
      "
    >
      <div className="flex items-center gap-4">

        <button
          type="button"
          onClick={onMenuClick}
          className="
            rounded-lg
            p-2
            transition
            hover:bg-secondary
            lg:hidden
          "
        >
          <Menu size={24} />
        </button>

        <h2 className="text-xl font-semibold text-primary">
          Dashboard
        </h2>

      </div>

      <button
        type="button"
        className="relative"
      >
        <Bell />

        <span
          className="
            absolute
            -right-1
            -top-1
            h-2
            w-2
            rounded-full
            bg-accent
          "
        />
      </button>
    </header>
  );
}
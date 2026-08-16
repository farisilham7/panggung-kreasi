import { Eye, Pencil, Trash2 } from "lucide-react";
import type { ActionButtonsProps } from "./actionbuttons.types";

export default function ActionButtons({
  onView,
  onEdit,
  onDelete,
}: ActionButtonsProps) {
  return (
    <div className="flex items-center justify-center gap-2">
      {/* Detail */}
      <button
        type="button"
        title="Detail"
        onClick={onView}
        className="
          flex
          h-10
          w-10
          items-center
          justify-center
          rounded-xl

          border
          border-blue-200

          bg-blue-50
          text-blue-600

          transition-all
          duration-200

          hover:-translate-y-0.5
          hover:bg-blue-600
          hover:text-white
          hover:shadow-md
        "
      >
        <Eye size={18} strokeWidth={2.2} />
      </button>

      {/* Edit */}
      <button
        type="button"
        title="Edit"
        onClick={onEdit}
        className="
          flex
          h-10
          w-10
          items-center
          justify-center
          rounded-xl

          border
          border-amber-200

          bg-amber-50
          text-amber-600

          transition-all
          duration-200

          hover:-translate-y-0.5
          hover:bg-amber-500
          hover:text-white
          hover:shadow-md
        "
      >
        <Pencil size={18} strokeWidth={2.2} />
      </button>

      {/* Delete */}
      <button
        type="button"
        title="Hapus"
        onClick={onDelete}
        className="
          flex
          h-10
          w-10
          items-center
          justify-center
          rounded-xl

          border
          border-red-200

          bg-red-50
          text-red-600

          transition-all
          duration-200

          hover:-translate-y-0.5
          hover:bg-red-600
          hover:text-white
          hover:shadow-md
        "
      >
        <Trash2 size={18} strokeWidth={2.2} />
      </button>
    </div>
  );
}
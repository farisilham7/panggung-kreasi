import type { ReactNode } from "react";

interface DataTableProps {
  headers: string[];
  children: ReactNode;
}

export default function DataTable({
  headers,
  children,
}: DataTableProps) {
  return (
    <div
      className="
        overflow-hidden
        rounded-3xl
        border
        border-border
        bg-white
        shadow-sm
      "
    >
      <div className="overflow-x-auto">
        <table className="min-w-full">
          <thead
            className="
              bg-secondary/70
              sticky
              top-0
              z-10
            "
          >
            <tr>
              {headers.map((header) => (
                <th
                  key={header}
                  className="
                    whitespace-nowrap
                    px-6
                    py-5
                    text-left
                    text-sm
                    uppercase
                    font-semibold
                    tracking-wide
                    text-primary
                  "
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>

          <tbody
    className="
        divide-y
        divide-border
    "
>
    {children}
</tbody>
        </table>
      </div>
    </div>
  );
}
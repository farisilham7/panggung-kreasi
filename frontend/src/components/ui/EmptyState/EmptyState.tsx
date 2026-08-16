import type { ReactNode } from "react";
import Card from "../Card/Card";

interface EmptyStateProps {
  icon?: ReactNode;
  title: string;
  description: string;
  action?: ReactNode;
}

export default function EmptyState({
  icon,
  title,
  description,
  action,
}: EmptyStateProps) {
  return (
    <Card
      className="
        flex
        min-h-[360px]
        flex-col
        items-center
        justify-center

        border
        border-dashed
        border-border

        p-10

        text-center

        transition-all
        duration-300

        hover:border-primary/20
        hover:shadow-xl
      "
    >
      {icon && (
        <div className="mb-6 text-primary">
          {icon}
        </div>
      )}

      <h2
        className="
          text-2xl
          font-bold
          text-primary
          sm:text-3xl
        "
      >
        {title}
      </h2>

      <p
        className="
          mt-3
          max-w-md
          text-sm
          text-text-secondary
          sm:text-base
        "
      >
        {description}
      </p>

      {action && (
        <div className="mt-8">
          {action}
        </div>
      )}
    </Card>
  );
}
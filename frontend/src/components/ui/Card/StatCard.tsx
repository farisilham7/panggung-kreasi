import type { ComponentType } from "react";
import Card from "./Card";

type IconType = ComponentType<{
  className?: string;
  size?: number;
}>;

interface StatCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: IconType;
}

export default function StatCard({
  title,
  value,
  subtitle,
  icon: Icon,
}: StatCardProps) {
  return (
    <Card
      className="
        group
        min-h-[170px]
        cursor-pointer
        overflow-hidden
        p-6

        transition-all
        duration-300
        ease-out

        hover:-translate-y-2
        hover:shadow-2xl
        hover:border-primary/10
        hover:ring-1
        hover:ring-primary/10
      "
    >
      <div className="flex items-start justify-between gap-6">
        {/* Content */}
        <div className="flex-1">
          <p className="text-sm text-text-secondary">
            {title}
          </p>

          <h2
            className="
              mt-3
              text-5xl
              font-bold
              tracking-tight
              text-primary

              transition-all
              duration-300
            "
          >
            {value}
          </h2>

          {subtitle && (
            <p className="mt-2 text-sm text-text-secondary">
              {subtitle}
            </p>
          )}
        </div>

        {/* Icon */}
        <div
  className="
    flex
    h-16
    w-16
    shrink-0
    items-center
    justify-center
    rounded-2xl
    bg-secondary
    shadow-sm

    transition-all
    duration-300

    group-hover:scale-110
    group-hover:rotate-6
    group-hover:shadow-lg
  "
>
  <Icon
    size={30}
    className="
      text-primary
      transition-all
      duration-300
      group-hover:scale-110
    "
  />
</div>
      </div>
    </Card>
  );
}
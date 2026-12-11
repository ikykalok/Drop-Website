import {
  Briefcase,
  Calculator,
  Code2,
  FileText,
  Film,
  FolderOpen,
  GraduationCap,
  Image as ImageIcon,
  Megaphone,
  Palette,
  ShieldCheck,
  Table2,
  Type,
} from "lucide-react";
import type { CategoryId } from "@/lib/catalog-types";
import { cn } from "@/lib/utils";

export function DropLogo({ size = 28 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect
        x="2"
        y="2"
        width="60"
        height="60"
        rx="16"
        fill="var(--sage-deep)"
      />
      <path d="M20 15H38V19H42V23H46V49H20V15Z" fill="#E5E8CE" />
      <rect x="24" y="19" width="9" height="3" fill="var(--sage-deep)" />
      <rect x="26" y="30" width="4.5" height="3" fill="var(--sage-deep)" />
      <rect x="34.5" y="30" width="4.5" height="3" fill="var(--sage-deep)" />
      <rect x="28" y="36" width="3" height="2.5" fill="var(--sage-deep)" />
      <rect x="34" y="36" width="3" height="2.5" fill="var(--sage-deep)" />
      <rect x="30.5" y="38.5" width="4" height="2.5" fill="var(--sage-deep)" />
    </svg>
  );
}

const ICON_MAP: Record<CategoryId, React.ComponentType<{ className?: string }>> = {
  images: ImageIcon,
  pdf: FileText,
  data: Table2,
  developer: Code2,
  text: Type,
  design: Palette,
  career: GraduationCap,
  files: FolderOpen,
  utilities: Calculator,
  business: Briefcase,
  social: Megaphone,
  security: ShieldCheck,
  media: Film,
};

export function CategoryIcon({
  category,
  size = "sm",
  className,
}: {
  category: CategoryId;
  size?: "xs" | "sm" | "md" | "lg";
  className?: string;
}) {
  const Icon = ICON_MAP[category] ?? FileText;
  const dims =
    size === "xs"
      ? "w-5 h-5 rounded-[6px]"
      : size === "sm"
      ? "w-7 h-7 rounded-[8px]"
      : size === "md"
      ? "w-8 h-8 rounded-[9px]"
      : "w-10 h-10 rounded-[11px]";
  const iconDims =
    size === "xs"
      ? "w-3 h-3 stroke-[1.75]"
      : size === "sm"
      ? "w-3.5 h-3.5 stroke-[1.75]"
      : size === "md"
      ? "w-4 h-4 stroke-[1.75]"
      : "w-5 h-5 stroke-[1.75]";

  return (
    <span
      data-cat={category}
      className={cn(
        "inline-flex shrink-0 items-center justify-center bg-[var(--cat-soft)] text-[var(--ink)] border border-[var(--edge-strong)]",
        dims,
        className
      )}
    >
      <Icon className={iconDims} />
    </span>
  );
}

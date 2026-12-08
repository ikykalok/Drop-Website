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

export function JellykitLogo({ size = 24 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect x="2" y="2" width="9" height="9" rx="2.4" fill="var(--blue)" />
      <rect x="13" y="2" width="9" height="9" rx="2.4" fill="var(--coral)" />
      <rect x="2" y="13" width="9" height="9" rx="2.4" fill="var(--acid)" />
      <rect x="13" y="13" width="9" height="9" rx="2.4" fill="var(--yellow)" />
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
      ? "w-5 h-5 rounded-[5px]"
      : size === "sm"
      ? "w-6 h-6 rounded-[6px]"
      : size === "md"
      ? "w-8 h-8 rounded-[8px]"
      : "w-10 h-10 rounded-[10px]";
  const iconDims =
    size === "xs"
      ? "w-3 h-3"
      : size === "sm"
      ? "w-3.5 h-3.5"
      : size === "md"
      ? "w-4 h-4"
      : "w-5 h-5";

  return (
    <span
      data-cat={category}
      className={cn(
        "inline-flex shrink-0 items-center justify-center bg-[var(--cat)] text-[#161513] border border-black/15",
        dims,
        className
      )}
    >
      <Icon className={iconDims} />
    </span>
  );
}

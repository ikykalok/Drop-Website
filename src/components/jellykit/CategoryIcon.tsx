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
        x="3"
        y="3"
        width="58"
        height="58"
        rx="14"
        fill="var(--yellow)"
        stroke="var(--edge)"
        strokeWidth="4"
      />
      <path
        d="M21 15H38V19H42V23H46V51H21V15Z"
        fill="#141414"
        fillOpacity="0.22"
        transform="translate(3 3)"
      />
      <path d="M19 13H37V17H41V21H45V49H19V13Z" fill="#141414" />
      <rect x="23" y="17" width="9" height="3" fill="#FAF7F0" />
      <rect x="25" y="29" width="5" height="3" fill="#FAF7F0" />
      <rect x="34" y="29" width="5" height="3" fill="#FAF7F0" />
      <rect x="27" y="35" width="3" height="2.5" fill="#FAF7F0" />
      <rect x="34" y="35" width="3" height="2.5" fill="#FAF7F0" />
      <rect x="30" y="37.5" width="4" height="2.5" fill="#FAF7F0" />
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
      ? "w-6 h-6 rounded-[7px]"
      : size === "md"
      ? "w-8 h-8 rounded-[9px]"
      : "w-10 h-10 rounded-[11px]";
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
        "inline-flex shrink-0 items-center justify-center bg-[var(--cat)] text-[#141414] border-2 border-[var(--edge-strong)]",
        dims,
        className
      )}
    >
      <Icon className={iconDims} />
    </span>
  );
}

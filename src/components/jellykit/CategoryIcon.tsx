import React from "react";
import type { CategoryId } from "@/lib/catalog-types";
import { cn } from "@/lib/utils";

/**
 * Official DROP brand mark (Image 6: warm off-white rounded square with dashed border and black pixel-stepped document).
 */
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
      <rect width="64" height="64" rx="14" fill="#efeadf" />
      <rect
        x="2.5"
        y="2.5"
        width="59"
        height="59"
        rx="12"
        stroke="#b3b1a8"
        strokeWidth="1.6"
        strokeDasharray="3.5 3.5"
      />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M17 12H38V14H40V16H42V18H44V20H46V22H48V52H17V12ZM20 15V49H45V25H35V15H20ZM38 17V22H43V20H41V18H39V17H38Z"
        fill="#181816"
      />
      <rect x="22" y="29.5" width="20" height="2.8" fill="#181816" />
      <rect x="22" y="36" width="20" height="2.8" fill="#181816" />
      <rect x="22" y="42.5" width="13.5" height="2.8" fill="#181816" />
    </svg>
  );
}

/**
 * Custom handcrafted retro-digital SVG glyphs for all 13 DROP categories.
 * Strictly follows Notype Editorial palette (Fjord Green, Lacquer Green, Charcoal, Ivory).
 */
function EditorialCategoryGlyph({
  category,
  className,
}: {
  category: CategoryId;
  className?: string;
}) {
  const props = {
    viewBox: "0 0 24 24",
    fill: "none",
    "aria-hidden": true as const,
    className,
  };

  switch (category) {
    case "images":
      return (
        <svg {...props}>
          <rect
            x="3"
            y="4.5"
            width="18"
            height="15"
            rx="3"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <circle cx="8.5" cy="9.5" r="1.7" fill="var(--primary)" />
          <path
            d="M4.5 17.5L10 12.2L13.5 15.5L16 13L19.5 17.5"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "pdf":
      return (
        <svg {...props}>
          <path
            d="M6 3.5H14.5L18.5 7.5V20.5H6V3.5Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path d="M14 3.5V8H18.5" stroke="currentColor" strokeWidth="1.5" />
          <path
            d="M8.8 12.5H15.2M8.8 15.8H13.4"
            stroke="var(--primary)"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
        </svg>
      );
    case "data":
      return (
        <svg {...props}>
          <rect
            x="3.5"
            y="4.5"
            width="17"
            height="15"
            rx="2.5"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <path d="M3.5 9.5H20.5" stroke="var(--primary)" strokeWidth="1.7" />
          <path
            d="M9.5 9.5V19.5M15 9.5V19.5M3.5 14.5H20.5"
            stroke="currentColor"
            strokeWidth="1.4"
          />
        </svg>
      );
    case "developer":
      return (
        <svg {...props}>
          <rect
            x="3"
            y="4.5"
            width="18"
            height="15"
            rx="3"
            fill="currentColor"
            fillOpacity="0.08"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <path
            d="M8 9.5L11 12L8 14.5"
            stroke="var(--primary)"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M12.5 14.5H16.5"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
        </svg>
      );
    case "text":
      return (
        <svg {...props}>
          <path
            d="M4.5 6.5H19.5M12 6.5V18.5"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
          <path
            d="M8.5 18.5H15.5"
            stroke="var(--primary)"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
          <path
            d="M4.5 6.5V8.5M19.5 6.5V8.5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );
    case "design":
      return (
        <svg {...props}>
          <path
            d="M12 4L18.5 11.5L15 17.5H9L5.5 11.5L12 4Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path d="M12 4V11.5" stroke="var(--primary)" strokeWidth="1.5" />
          <circle cx="12" cy="12" r="1.6" fill="var(--primary)" />
          <path d="M8.5 20H15.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case "career":
      return (
        <svg {...props}>
          <rect
            x="4"
            y="7.5"
            width="16"
            height="12"
            rx="2.5"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <path
            d="M9 7.5V5.5C9 4.7 9.7 4 10.5 4H13.5C14.3 4 15 4.7 15 5.5V7.5"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path d="M4 12.5H20" stroke="var(--primary)" strokeWidth="1.5" />
          <rect x="10.7" y="11.2" width="2.6" height="2.6" rx="0.6" fill="var(--primary)" />
        </svg>
      );
    case "files":
      return (
        <svg {...props}>
          <path
            d="M3.5 6.5C3.5 5.4 4.4 4.5 5.5 4.5H9.5L11.5 7H18.5C19.6 7 20.5 7.9 20.5 9V17.5C20.5 18.6 19.6 19.5 18.5 19.5H5.5C4.4 19.5 3.5 18.6 3.5 17.5V6.5Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path d="M7.5 13.2H16.5" stroke="var(--primary)" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );
    case "utilities":
      return (
        <svg {...props}>
          <rect
            x="5"
            y="3.5"
            width="14"
            height="17"
            rx="2.5"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <rect x="7.5" y="6" width="9" height="3.5" rx="1" fill="var(--primary)" fillOpacity="0.22" stroke="var(--primary)" strokeWidth="1.2" />
          <circle cx="8.5" cy="13" r="1" fill="currentColor" />
          <circle cx="12" cy="13" r="1" fill="currentColor" />
          <circle cx="15.5" cy="13" r="1" fill="currentColor" />
          <circle cx="8.5" cy="16.8" r="1" fill="currentColor" />
          <circle cx="12" cy="16.8" r="1" fill="currentColor" />
          <circle cx="15.5" cy="16.8" r="1" fill="var(--primary)" />
        </svg>
      );
    case "business":
      return (
        <svg {...props}>
          <path
            d="M5.5 4H18.5V20L15.5 18L12 20L8.5 18L5.5 20V4Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M8.5 8.5H15.5M8.5 12H13.5"
            stroke="var(--primary)"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      );
    case "social":
      return (
        <svg {...props}>
          <path
            d="M4.5 5.5H19.5V15.5H10.5L6.5 19V15.5H4.5V5.5Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M8.5 10.5H15.5M12 8V13"
            stroke="var(--primary)"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      );
    case "security":
      return (
        <svg {...props}>
          <path
            d="M12 3.5L19 6.5V11.5C19 16 16 19.3 12 20.5C8 19.3 5 16 5 11.5V6.5L12 3.5Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M9.2 12L11.2 14L15 10"
            stroke="var(--primary)"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "media":
      return (
        <svg {...props}>
          <rect
            x="3.5"
            y="5"
            width="17"
            height="14"
            rx="3"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <path
            d="M7 12V12M10 9.5V14.5M13 8V16M16 10.2V13.8M18.5 11.5V12.5"
            stroke="var(--primary)"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
        </svg>
      );
    default:
      return (
        <svg {...props}>
          <rect x="4" y="4" width="16" height="16" rx="3" stroke="currentColor" strokeWidth="1.6" />
          <path d="M8 12H16" stroke="var(--primary)" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );
  }
}

export function CategoryIcon({
  category,
  size = "sm",
  variant = "stamp",
  className,
}: {
  category: CategoryId;
  size?: "xs" | "sm" | "md" | "lg" | "xl";
  variant?: "stamp" | "solid" | "charcoal" | "paper";
  className?: string;
}) {
  const dims =
    size === "xs"
      ? "w-6 h-6 rounded-[6px]"
      : size === "sm"
      ? "w-7 h-7 rounded-[7px]"
      : size === "md"
      ? "w-9 h-9 rounded-[9px]"
      : size === "lg"
      ? "w-11 h-11 rounded-[12px]"
      : "w-14 h-14 sm:w-[60px] sm:h-[60px] rounded-[14px]";
  const iconDims =
    size === "xs"
      ? "w-3.5 h-3.5"
      : size === "sm"
      ? "w-4 h-4"
      : size === "md"
      ? "w-5 h-5"
      : size === "lg"
      ? "w-6 h-6"
      : "w-7 h-7 sm:w-8 sm:h-8";

  const toneClass =
    variant === "solid"
      ? "bg-[#034f46] text-[#efeadf] border-[#034f46] [--primary:#efeadf] shadow-[0_6px_14px_rgba(3,79,70,0.18)]"
      : variant === "charcoal"
      ? "bg-[#2a2825] text-[#efeadf] border-[#2a2825] [--primary:#efeadf] shadow-[0_6px_14px_rgba(42,40,37,0.18)]"
      : variant === "paper"
      ? "bg-[#ffffff] text-[#2a2825] border-[#2a2825]/60 shadow-[0_6px_14px_rgba(42,40,37,0.10)]"
      : "bg-[var(--cat-soft)] text-[var(--ink)] border-[var(--edge)]";

  return (
    <span
      data-cat={category}
      className={cn(
        "inline-flex shrink-0 items-center justify-center border",
        toneClass,
        dims,
        className
      )}
    >
      <EditorialCategoryGlyph category={category} className={iconDims} />
    </span>
  );
}

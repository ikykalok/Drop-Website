"use client";

import React from "react";
import dynamic from "next/dynamic";
import type { ToolItem } from "@/lib/catalog-types";

function EngineSkeleton() {
  return (
    <div className="nb-card p-8 min-h-[320px] flex flex-col items-center justify-center gap-3 text-[13px] text-[var(--ink-3)]">
      <div className="w-8 h-8 rounded-full border-2 border-[var(--edge)] border-t-[var(--primary)] animate-spin" />
      <span>Loading local workspace...</span>
    </div>
  );
}

const BusinessStudioEngine = dynamic(
  () => import("./engines/BusinessStudioEngine").then((m) => m.BusinessStudioEngine),
  { loading: EngineSkeleton }
);
const DataStudioEngine = dynamic(
  () => import("./engines/DataStudioEngine").then((m) => m.DataStudioEngine),
  { loading: EngineSkeleton }
);
const DesignStudioEngine = dynamic(
  () => import("./engines/DesignStudioEngine").then((m) => m.DesignStudioEngine),
  { loading: EngineSkeleton }
);
const DevStudioEngine = dynamic(
  () => import("./engines/DevStudioEngine").then((m) => m.DevStudioEngine),
  { loading: EngineSkeleton }
);
const FileStudioEngine = dynamic(
  () => import("./engines/FileStudioEngine").then((m) => m.FileStudioEngine),
  { loading: EngineSkeleton }
);
const ImageMetadataEngine = dynamic(
  () => import("./engines/ImageMetadataEngine").then((m) => m.ImageMetadataEngine),
  { loading: EngineSkeleton }
);
const ImageStudioEngine = dynamic(
  () => import("./engines/ImageStudioEngine").then((m) => m.ImageStudioEngine),
  { loading: EngineSkeleton }
);
const MediaStudioEngine = dynamic(
  () => import("./engines/MediaStudioEngine").then((m) => m.MediaStudioEngine),
  { loading: EngineSkeleton }
);
const PdfInspectorEngine = dynamic(
  () => import("./engines/PdfInspectorEngine").then((m) => m.PdfInspectorEngine),
  { loading: EngineSkeleton }
);
const PdfStudioEngine = dynamic(
  () => import("./engines/PdfStudioEngine").then((m) => m.PdfStudioEngine),
  { loading: EngineSkeleton }
);
const SecurityStudioEngine = dynamic(
  () => import("./engines/SecurityStudioEngine").then((m) => m.SecurityStudioEngine),
  { loading: EngineSkeleton }
);
const TextStudioEngine = dynamic(
  () => import("./engines/TextStudioEngine").then((m) => m.TextStudioEngine),
  { loading: EngineSkeleton }
);
const UtilityStudioEngine = dynamic(
  () => import("./engines/UtilityStudioEngine").then((m) => m.UtilityStudioEngine),
  { loading: EngineSkeleton }
);

export function ToolEngineRouter({ tool }: { tool: ToolItem }) {
  switch (tool.engine) {
    case "image-studio":
      return <ImageStudioEngine tool={tool} />;
    case "image-metadata":
      return <ImageMetadataEngine tool={tool} />;
    case "pdf-studio":
      return <PdfStudioEngine tool={tool} />;
    case "pdf-inspector":
      return <PdfInspectorEngine tool={tool} />;
    case "data-studio":
      return <DataStudioEngine tool={tool} />;
    case "dev-studio":
      return <DevStudioEngine tool={tool} />;
    case "text-studio":
      return <TextStudioEngine tool={tool} />;
    case "design-studio":
      return <DesignStudioEngine tool={tool} />;
    case "file-studio":
      return <FileStudioEngine tool={tool} />;
    case "utility-studio":
      return <UtilityStudioEngine tool={tool} />;
    case "business-studio":
      return <BusinessStudioEngine tool={tool} />;
    case "security-studio":
      return <SecurityStudioEngine tool={tool} />;
    case "media-studio":
      return <MediaStudioEngine tool={tool} />;
    default:
      return <UtilityStudioEngine tool={tool} />;
  }
}

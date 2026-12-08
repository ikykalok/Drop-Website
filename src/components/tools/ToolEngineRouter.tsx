"use client";

import React from "react";
import type { ToolItem } from "@/lib/catalog-types";
import { BusinessStudioEngine } from "./engines/BusinessStudioEngine";
import { DataStudioEngine } from "./engines/DataStudioEngine";
import { DesignStudioEngine } from "./engines/DesignStudioEngine";
import { DevStudioEngine } from "./engines/DevStudioEngine";
import { FileStudioEngine } from "./engines/FileStudioEngine";
import { ImageMetadataEngine } from "./engines/ImageMetadataEngine";
import { ImageStudioEngine } from "./engines/ImageStudioEngine";
import { MediaStudioEngine } from "./engines/MediaStudioEngine";
import { PdfInspectorEngine } from "./engines/PdfInspectorEngine";
import { PdfStudioEngine } from "./engines/PdfStudioEngine";
import { SecurityStudioEngine } from "./engines/SecurityStudioEngine";
import { TextStudioEngine } from "./engines/TextStudioEngine";
import { UtilityStudioEngine } from "./engines/UtilityStudioEngine";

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

import { useState } from "react";

import type { ArtStyle, ImageSize } from "@/consts";
import type { GlobalSettings } from "@/types";

export const useGlobalSettings = () => {
  const [settings, setSettings] = useState<GlobalSettings>({
    artStyle: "anime",
    imageSize: "1K",
  });

  const setArtStyle = (style: ArtStyle) => {
    setSettings((prev) => ({ ...prev, artStyle: style }));
  };

  const setImageSize = (size: ImageSize) => {
    setSettings((prev) => ({ ...prev, imageSize: size }));
  };

  return {
    settings,
    setArtStyle,
    setImageSize,
  };
};

import type { ArtStyle, ImageSize } from "@/consts";

export interface Scene {
  id: string;
  name: string;
  prompt: string;
  status: "idle" | "generating" | "completed" | "error";
  imageUrl?: string;
  errorMessage?: string;
  /** 画像生成時に使用したアートスタイル */
  generatedArtStyle?: ArtStyle;
  /** 画像生成時に使用した画像サイズ */
  generatedImageSize?: ImageSize;
}

export interface GlobalSettings {
  artStyle: ArtStyle;
  imageSize: ImageSize;
}

export const createSceneObj = (name: string, prompt: string): Scene => ({
  id: crypto.randomUUID(),
  name,
  prompt,
  status: "idle",
});

import { useState } from "react";

import type { ArtStyle, ImageSize } from "@/consts";
import { generateSceneImage } from "@/services/geminiService";
import { createSceneObj, type Scene } from "@/types";
import { getErrorMessage } from "@/utils/error";

export const useScenes = () => {
  const [scenes, setScenes] = useState<Scene[]>([]);

  const addScene = () => {
    setScenes((prev) => [
      ...prev,
      createSceneObj(`Scene ${prev.length + 1}`, ""),
    ]);
  };

  const removeScene = (id: string) => {
    setScenes((prev) => prev.filter((s) => s.id !== id));
  };

  const updateScene = (id: string, field: keyof Scene, value: string) => {
    setScenes((prev) =>
      prev.map((s) => (s.id === id ? { ...s, [field]: value } : s)),
    );
  };

  const generateSingleScene = async (
    sceneId: string,
    currentScenes: Scene[],
    artStyle: ArtStyle,
    imageSize: ImageSize,
  ) => {
    const sceneToGenerate = currentScenes.find((s) => s.id === sceneId);
    if (!sceneToGenerate || !sceneToGenerate.prompt.trim()) return;

    // ステータスを生成中に更新
    setScenes((prev) =>
      prev.map((s) =>
        s.id === sceneId
          ? {
              ...s,
              status: "generating",
              errorMessage: undefined,
              imageUrl: undefined,
              generatedArtStyle: undefined,
              generatedImageSize: undefined,
            }
          : s,
      ),
    );

    try {
      const imageUrl = await generateSceneImage(
        sceneToGenerate.prompt,
        artStyle,
        imageSize,
      );

      setScenes((prev) =>
        prev.map((s) =>
          s.id === sceneId
            ? {
                ...s,
                status: "completed",
                imageUrl,
                generatedArtStyle: artStyle,
                generatedImageSize: imageSize,
              }
            : s,
        ),
      );
    } catch (error: unknown) {
      setScenes((prev) =>
        prev.map((s) =>
          s.id === sceneId
            ? {
                ...s,
                status: "error",
                imageUrl: undefined,
                generatedArtStyle: undefined,
                generatedImageSize: undefined,
                errorMessage: getErrorMessage(error),
              }
            : s,
        ),
      );
    }
  };

  return {
    scenes,
    addScene,
    removeScene,
    updateScene,
    setScenes,
    generateSingleScene,
  };
};

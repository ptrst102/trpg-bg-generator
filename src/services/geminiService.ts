import { GoogleGenAI, Type } from "@google/genai";

import type { ArtStyle, ImageSize } from "@/consts";
import { STYLE_PROMPTS } from "@/consts";
import { getErrorMessage } from "@/utils/error";

const googleGenAI = new GoogleGenAI({
  apiKey: import.meta.env.VITE_GEMINI_API_KEY,
});

const constructPrompt = (description: string, style: ArtStyle) => {
  const stylePrompt = STYLE_PROMPTS[style];

  return `Generate a high-quality background image for use in an online TRPG virtual tabletop.

This image is a pure background. Focus entirely on the environment and scenery.
Do NOT include any characters, people, creatures, vehicles, user interface elements, logos, or text.

Art Style: ${stylePrompt}

Scene Description: ${description}`;
};

export const generateSceneImage = async (
  description: string,
  style: ArtStyle,
  imageSize: ImageSize,
) => {
  const fullPrompt = constructPrompt(description, style);

  try {
    const response = await googleGenAI.models.generateContent({
      model: "gemini-3-pro-image-preview",
      contents: {
        parts: [
          {
            text: fullPrompt,
          },
        ],
      },
      config: {
        imageConfig: {
          aspectRatio: "16:9",
          imageSize: imageSize,
        },
      },
    });

    // レスポンスを解析して画像パートを取得
    if (response.candidates && response.candidates.length > 0) {
      const parts = response.candidates[0].content?.parts;
      for (const part of parts ?? []) {
        if (part.inlineData?.data) {
          const base64Data = part.inlineData.data;
          const mimeType = part.inlineData.mimeType || "image/png";
          return `data:${mimeType};base64,${base64Data}`;
        }
      }
    }

    throw new Error("No image data found in response");
  } catch (error: unknown) {
    console.error("Gemini Image Generation Error:", error);
    throw new Error(getErrorMessage(error) || "Failed to generate image");
  }
};

export const extractScenesFromPdf = async (
  base64Pdf: string,
): Promise<Array<{ name: string; description: string }>> => {
  try {
    const response = await googleGenAI.models.generateContent({
      model: "gemini-2.5-flash",
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: "application/pdf",
              data: base64Pdf,
            },
          },
          {
            text: `You are an assistant for a Tabletop RPG Game Master. Analyze this PDF scenario.
Identify all unique locations or scenes where the story takes place that would require a background image.
For each location, provide a concise 'name' and a rich, visual 'description' focusing on physical details, lighting, and atmosphere suitable for an image generator.
Ignore game rules, mechanics, and character stats.
Please response in Japanese.
Return a JSON array.`,
          },
        ],
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              name: { type: Type.STRING },
              description: { type: Type.STRING },
            },
            required: ["name", "description"],
          },
        },
      },
    });

    if (response.text) {
      return JSON.parse(response.text);
    }
    return [];
  } catch (error: unknown) {
    console.error("Gemini PDF Analysis Error:", error);
    throw new Error(getErrorMessage(error) || "Failed to analyze PDF");
  }
};

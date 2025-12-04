export const ART_STYLES = [
  { value: "anime", label: "アニメ背景風" },
  { value: "realistic", label: "写実写真風" },
  { value: "film_photo", label: "フィルム写真風" },
  { value: "cartoon", label: "カートゥーン風" },
] as const;
export type ArtStyle = (typeof ART_STYLES)[number]["value"];
export const STYLE_PROMPTS = {
  anime: [
    "Japanese hand-painted anime background style.",
    "Semi-realistic rendering with soft, natural lighting.",
    "Minimal visible lineart; edges blend into the painting rather than forming strong outlines.",
    "Balanced, natural color palette without exaggerated saturation.",
    "Detailed contemporary scenery with realistic materials and textures.",
    "Calm and clean atmosphere typical of modern everyday Japanese background art.",
  ].join(" "),
  realistic: [
    "High-quality photorealistic style.",
    "Natural lighting and believable colors, realistic materials and textures.",
    "Looks like a professional photograph taken with a modern digital camera.",
    "No stylization, no exaggeration, grounded in real-world appearance.",
  ].join(" "),
  film_photo: [
    "Cinematic film photography style.",
    "Looks like it was shot on 35mm film with subtle grain and halation.",
    "Soft contrast, gentle highlight roll-off, rich but slightly muted colors.",
    "Atmospheric, with a sense of real-world light and a cinematic mood.",
  ].join(" "),
  cartoon: [
    "Cartoon-style background art inspired by Western animation.",
    "Clearly defined and bold lineart with simplified shapes.",
    "Brighter, more saturated colors with stylized shading.",
    "Clean silhouettes, slightly exaggerated proportions in objects and scenery.",
    "A playful, expressive look without photorealistic detail.",
  ].join(" "),
} as const satisfies Record<ArtStyle, string>;

export const IMAGE_SIZES = [
  { value: "1K", label: "1K" },
  { value: "2K", label: "2K" },
  { value: "4K", label: "4K" },
] as const;
export type ImageSize = (typeof IMAGE_SIZES)[number]["value"];

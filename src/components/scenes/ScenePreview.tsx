import { Download, Image as ImageIcon, Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import type { Scene } from "@/types";

interface ScenePreviewProps {
  scene: Scene;
}

export const ScenePreview = ({ scene }: ScenePreviewProps) => {
  return (
    <div className="w-full md:w-2/3 shrink-0 bg-secondary rounded-lg border border-border overflow-hidden relative aspect-video">
      {scene.imageUrl ? (
        <div className="group/image relative w-full h-full">
          <img
            src={scene.imageUrl}
            alt={scene.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute bottom-3 right-3 flex items-center justify-end">
            <Button
              variant="secondary"
              size="icon"
              className="rounded-full bg-black/70 text-white hover:bg-black/80 border-white/20 md:opacity-0 md:group-hover/image:opacity-100 md:group-focus-within/image:opacity-100 transition-opacity"
              asChild
            >
              <a
                href={scene.imageUrl}
                download={`${scene.name.replace(/\s+/g, "_")}.png`}
                title="画像をダウンロード"
              >
                <Download className="w-5 h-5" />
              </a>
            </Button>
          </div>
        </div>
      ) : (
        <div className="w-full h-full flex flex-col items-center justify-center text-muted-foreground gap-3">
          {scene.status === "generating" ? (
            <>
              <Loader2 className="w-8 h-8 animate-spin text-primary" />
              <span className="text-xs animate-pulse">画像を生成中・・・</span>
            </>
          ) : (
            <>
              <ImageIcon className="w-8 h-8 opacity-50" />
              <span className="text-xs">No image generated</span>
            </>
          )}
        </div>
      )}
    </div>
  );
};

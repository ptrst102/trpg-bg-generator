import { Loader2, Wand2, X } from "lucide-react";

import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardHeader,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import type { Scene } from "@/types";
import { ScenePreview } from "./ScenePreview";

interface SceneCardProps {
  scene: Scene;
  index: number;
  onRemove: (id: string) => void;
  onChange: (id: string, field: keyof Scene, value: string) => void;
  onGenerate: (id: string) => void;
}

export const SceneCard = ({
  scene,
  index,
  onRemove,
  onChange,
  onGenerate,
}: SceneCardProps) => {
  return (
    <Card className="transition-all hover:border-muted-foreground/50 group">
      <CardHeader>
        <Input
          value={scene.name}
          onChange={(e) => onChange(scene.id, "name", e.target.value)}
          placeholder={`シーン ${index + 1}`}
          className="text-lg font-semibold border-0 border-b border-transparent focus-visible:border-primary focus-visible:ring-0 rounded-none px-0 shadow-none"
        />
        <CardAction>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => onRemove(scene.id)}
            className="h-8 w-8 hover:text-destructive"
            title="シーンを削除"
          >
            <X className="w-4 h-4" />
          </Button>
        </CardAction>
      </CardHeader>

      <CardContent>
        <div className="flex flex-col md:flex-row gap-6">
          <div className="w-full md:w-1/3 space-y-4">
            <Textarea
              value={scene.prompt}
              onChange={(e) => onChange(scene.id, "prompt", e.target.value)}
              placeholder="シーンを文章で詳しく描写してください"
              className="min-h-32 resize-none"
            />

            {scene.errorMessage && (
              <Alert variant="destructive">
                <AlertDescription>Error: {scene.errorMessage}</AlertDescription>
              </Alert>
            )}

            <Button
              variant="default"
              onClick={() => onGenerate(scene.id)}
              disabled={scene.status === "generating" || !scene.prompt.trim()}
            >
              {scene.status === "generating" ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Wand2 className="w-4 h-4" />
              )}
              画像を生成
            </Button>
          </div>

          <ScenePreview scene={scene} />
        </div>
      </CardContent>
    </Card>
  );
};

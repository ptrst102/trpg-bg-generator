import { FileUp, Loader2, Plus } from "lucide-react";

import { Button } from "@/components/ui/button";
import type { Scene } from "@/types";
import { EmptyState } from "./EmptyState";
import { SceneCard } from "./SceneCard";

interface SceneListProps {
  scenes: Scene[];
  isAnalyzingPdf: boolean;
  onAddScene: () => void;
  onRemoveScene: (id: string) => void;
  onSceneChange: (id: string, field: keyof Scene, value: string) => void;
  onGenerateScene: (id: string) => void;
  onImportPdf: () => void;
}

export const SceneList = ({
  scenes,
  isAnalyzingPdf,
  onAddScene,
  onRemoveScene,
  onSceneChange,
  onGenerateScene,
  onImportPdf,
}: SceneListProps) => {
  return (
    <div className="flex-1 space-y-6">
      <div className="flex items-center justify-end mb-2">
        <div className="flex gap-2">
          <Button
            variant="outline"
            onClick={onImportPdf}
            disabled={isAnalyzingPdf}
          >
            {isAnalyzingPdf ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                PDFを分析中・・・
              </>
            ) : (
              <>
                <FileUp className="w-4 h-4" />
                PDFからシーンを追加
              </>
            )}
          </Button>
          <Button variant="outline" onClick={onAddScene}>
            <Plus className="w-4 h-4" />
            シーンを追加
          </Button>
        </div>
      </div>

      <div className="space-y-6">
        {scenes.map((scene, index) => (
          <SceneCard
            key={scene.id}
            scene={scene}
            index={index}
            onRemove={onRemoveScene}
            onChange={onSceneChange}
            onGenerate={onGenerateScene}
          />
        ))}

        {scenes.length === 0 && <EmptyState onAddScene={onAddScene} />}
      </div>
    </div>
  );
};

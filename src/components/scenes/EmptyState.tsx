import { Plus } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from "@/components/ui/empty";

interface EmptyStateProps {
  onAddScene: () => void;
}

export const EmptyState = ({ onAddScene }: EmptyStateProps) => {
  return (
    <Empty className="border bg-card/30">
      <EmptyHeader>
        <EmptyTitle>シーンがありません</EmptyTitle>
        <EmptyDescription>シーンを追加してください。</EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <div className="flex gap-4 justify-center">
          <Button variant="outline" onClick={onAddScene}>
            <Plus className="w-4 h-4" />
            シーンを追加
          </Button>
        </div>
      </EmptyContent>
    </Empty>
  );
};

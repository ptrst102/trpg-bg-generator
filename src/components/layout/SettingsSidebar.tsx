import { Settings } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import {
  ART_STYLES,
  type ArtStyle,
  IMAGE_SIZES,
  type ImageSize,
} from "@/consts";

interface SettingsSidebarProps {
  artStyle: ArtStyle;
  imageSize: ImageSize;
  onArtStyleChange: (style: ArtStyle) => void;
  onImageSizeChange: (size: ImageSize) => void;
}

export const SettingsSidebar = ({
  artStyle,
  imageSize,
  onArtStyleChange,
  onImageSizeChange,
}: SettingsSidebarProps) => {
  return (
    <aside className="lg:w-80 shrink-0">
      <Card className="sticky top-24">
        <CardHeader className="pb-4">
          <CardTitle className="flex items-center gap-2 text-primary">
            <Settings className="w-5 h-5" />
            設定
          </CardTitle>
        </CardHeader>

        <CardContent className="space-y-6">
          {/* アートスタイル */}
          <div className="space-y-3">
            <Label className="text-muted-foreground">アートスタイル</Label>
            <Select value={artStyle} onValueChange={onArtStyleChange}>
              <SelectTrigger>
                <SelectValue placeholder="Select art style" />
              </SelectTrigger>
              <SelectContent>
                {ART_STYLES.map((style) => (
                  <SelectItem key={style.value} value={style.value}>
                    {style.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <Separator />

          {/* 画像サイズ */}
          <div className="space-y-3">
            <Label className="text-muted-foreground">画像サイズ</Label>
            <Select value={imageSize} onValueChange={onImageSizeChange}>
              <SelectTrigger>
                <SelectValue placeholder="Select image size" />
              </SelectTrigger>
              <SelectContent>
                {IMAGE_SIZES.map((size) => (
                  <SelectItem key={size.value} value={size.value}>
                    {size.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>
    </aside>
  );
};

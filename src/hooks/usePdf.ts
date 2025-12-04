import { useRef, useState } from "react";

import { extractScenesFromPdf } from "@/services/geminiService";
import { createSceneObj, type Scene } from "@/types";
import { getErrorMessage } from "@/utils/error";

export const usePdf = () => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isAnalyzingPdf, setIsAnalyzingPdf] = useState(false);

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  const resetFileInput = () => {
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handlePdfUpload = (
    event: React.ChangeEvent<HTMLInputElement>,
    setScenes: React.Dispatch<React.SetStateAction<Scene[]>>,
  ) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (file.type !== "application/pdf") {
      alert("PDFファイルを選択してください。");
      resetFileInput();
      return;
    }

    setIsAnalyzingPdf(true);

    const reader = new FileReader();
    reader.onloadend = async () => {
      const result = reader.result;
      // 型ガード: readAsDataURLは常に文字列を返す
      if (typeof result !== "string") {
        setIsAnalyzingPdf(false);
        resetFileInput();
        alert("PDFの読み込みに失敗しました。別のファイルでお試しください。");
        return;
      }

      // データURLプレフィックスを削除して生のbase64を取得
      const base64Content = result.split(",")[1];

      try {
        const extractedScenes = await extractScenesFromPdf(base64Content);

        if (extractedScenes.length === 0) {
          alert("PDF内にシーンが見つかりませんでした。");
        } else {
          const newScenes = extractedScenes.map((s) =>
            createSceneObj(s.name, s.description),
          );

          setScenes((prev) => [...prev, ...newScenes]);
        }
      } catch (err: unknown) {
        console.error(err);
        alert(`PDFの解析に失敗しました: ${getErrorMessage(err)}`);
      } finally {
        setIsAnalyzingPdf(false);
        resetFileInput();
      }
    };

    reader.onerror = () => {
      console.error("FileReader error:", reader.error);
      setIsAnalyzingPdf(false);
      resetFileInput();
      alert(
        "PDFの読み込み中にエラーが発生しました。別のファイルでお試しください。",
      );
    };

    reader.readAsDataURL(file);
  };

  return {
    fileInputRef,
    isAnalyzingPdf,
    handlePdfUpload,
    triggerFileInput,
  };
};

import { Header } from "./components/layout/Header";
import { SettingsSidebar } from "./components/layout/SettingsSidebar";
import { SceneList } from "./components/scenes/SceneList";
import { useGlobalSettings } from "./hooks/useGlobalSettings";
import { usePdf } from "./hooks/usePdf";
import { useScenes } from "./hooks/useScenes";

const App = () => {
  const { settings, setArtStyle, setImageSize } = useGlobalSettings();

  const {
    scenes,
    addScene,
    removeScene,
    updateScene,
    setScenes,
    generateSingleScene,
  } = useScenes();

  const { fileInputRef, isAnalyzingPdf, handlePdfUpload, triggerFileInput } =
    usePdf();

  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-primary/30">
      <input
        type="file"
        ref={fileInputRef}
        onChange={(e) => handlePdfUpload(e, setScenes)}
        accept="application/pdf"
        className="hidden"
      />

      <Header />

      <main className="container mx-auto px-4 py-8 flex flex-col lg:flex-row gap-8">
        <SettingsSidebar
          artStyle={settings.artStyle}
          imageSize={settings.imageSize}
          onArtStyleChange={setArtStyle}
          onImageSizeChange={setImageSize}
        />

        <SceneList
          scenes={scenes}
          isAnalyzingPdf={isAnalyzingPdf}
          onAddScene={addScene}
          onRemoveScene={removeScene}
          onSceneChange={updateScene}
          onGenerateScene={(sceneId) =>
            generateSingleScene(
              sceneId,
              scenes,
              settings.artStyle,
              settings.imageSize,
            )
          }
          onImportPdf={triggerFileInput}
        />
      </main>
    </div>
  );
};

export default App;

export const Header = () => {
  return (
    <header className="border-b border-border bg-background/50 backdrop-blur-md sticky top-0 z-40">
      <div className="container mx-auto px-4 h-16 flex items-center">
        <div>
          <h1 className="text-xl font-bold bg-clip-text text-transparent bg-linear-to-r from-foreground to-muted-foreground">
            TRPG bg generator
          </h1>
          <p className="text-xs text-muted-foreground">TRPG用の背景画像生成</p>
        </div>
      </div>
    </header>
  );
};

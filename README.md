# TRPG bg generator

TRPGセッション用の背景画像をAIで自動生成するWebアプリケーションです。

## 機能

- **AI画像生成**: Google Gemini AIを使用してシーンの説明から背景画像を生成します。
- **PDFインポート・分析**: TRPGシナリオのPDFをアップロードし、シーンの説明を自動抽出します

## セットアップ

### 必要条件

- Node.js 22以上（[Volta](https://volta.sh/)推奨）
- Google Gemini APIキー([Google AI Studio](https://aistudio.google.com/api-keys)で取得してください)

### インストール

依存関係をインストールします。

```bash
npm install
```

`.env.local`を新規作成します。

Gemini APIキーを設定してください。

```
VITE_GEMINI_API_KEY=(your_gemini_api_key_here)
```

以下のコマンドでアプリを起動します。

```bash
npm run dev
```

http://localhost:5173/ にアクセスしてください。

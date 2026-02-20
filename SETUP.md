# 開発セットアップガイド

このプロジェクト（Tracing Tadataka）の開発環境を構築するための手順です。

## 1. 動作要件
- Node.js 20.x 以上
- Android Studio (Bumblebee以降を推奨)
- Java Development Kit (JDK) 17
- Capacitor CLI (`npm install -g @capacitor/cli`)

## 2. 環境変数の設定
プロジェクトのルートディレクトリに `.env` ファイルを作成し、以下の項目を設定してください（詳細は `.env.example` を参照）。

```bash
VITE_FIREBASE_API_KEY=xxx
VITE_FIREBASE_AUTH_DOMAIN=xxx
VITE_FIREBASE_PROJECT_ID=xxx
VITE_FIREBASE_STORAGE_BUCKET=xxx
VITE_FIREBASE_MESSAGING_SENDER_ID=xxx
VITE_FIREBASE_APP_ID=xxx
```

## 3. インストールと起動
```bash
# 依存関係のインストール
npm install

# Web版の起動 (ブラウザで確認)
npm run dev

# Androidプロジェクトへの同期
npx cap sync android

# Android Studioで開く
npx cap open android
```

## 4. Android開発環境のトラブルシューティング

### ANDROID_HOME の設定 (Windows)
システム環境変数に以下を追加してください。
- `ANDROID_HOME`: `C:\Users\<ユーザー名>\AppData\Local\Android\Sdk`
- `Path` に追加: `%ANDROID_HOME%\platform-tools`, `%ANDROID_HOME%\cmdline-tools\latest\bin`

### JDK バージョン
Android Gradle Plugin の関係上、JDK 17 が必要です。Android Studio の設定から `Build, Execution, Deployment > Build Tools > Gradle` の Gradle JDK が 17 になっていることを確認してください。

## 5. コーディング規約
`user_global` に基づく以下のルールを遵守してください。
- `export default` は禁止。全て名前付きエクスポートを使用する。
- 変数は原則 `const` を使用し、不変性を保つ。
- 外部APIやストレージからのデータ取得にはバリデーションを行う。

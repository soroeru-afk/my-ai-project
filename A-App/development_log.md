# 開発ログ / Development Log

## ユーザー情報 / User Profile

- **呼び名**: カオルさま
- **プロジェクトディレクトリ**: `c:\Users\soroe\my-ai-project`
- **使用言語**: 日本語でのやり取りを好む
- **Git初期化済み**: Yes（2026-03-31）

---

## プロジェクト概要 / Project Overview

**アプリ名**: Awesome Theme Clock  
**種類**: スタイリッシュな時計アプリ（Web）  
**ファイル構成**:
```
my-ai-project/
├── .git/
└── A-App/
    ├── development_log.md   ← このファイル
    └── A-Clock/
        ├── index.html       — メイン構造
        ├── style.css        — スタイル（テーマ変数ベース）
        └── script.js        — ロジック（時計・パーティクル・天気API）
```

---

## 実装済み機能 / Implemented Features

### 🕐 時計機能
- リアルタイム時刻表示（時:分:秒 + ミリ秒）
- 日付・曜日表示（英語大文字）
- 秒針リング（円形、アニメーション付き）

### 🎨 テーマシステム
- **Cyberpunk**（デフォルト）: シアン＆マゼンタ、グロー効果、スキャンライン
- **Monochrome**: モノクロ、ミニマル
- **Pastel**: パステルカラー、ソフト
- CSS変数（`--var`）によるテーマ切り替え
- ボタンクリックでリアルタイム切り替え

### 🌦️ 天気パーティクルシステム
- Open-Meteo APIで群馬県渋川市の天気取得（10分ごと更新）
- 天気に応じてパーティクルが変化: Clear / Cloudy / Rain / Snow / Thunderstorm
- パーティクルの色はテーマに連動（CSS変数から取得）
- Canvasアニメーション（`requestAnimationFrame`）

### 📱 レスポンシブ対応
- `@media (max-width: 600px)` でモバイル対応

---

## 開発履歴 / Changelog

### 2026-03-31
- プロジェクト開始（クロックアプリ新規作成）
- `index.html`, `style.css`, `script.js` 作成
- テーマ3種（Cyberpunk / Monochrome / Pastel）実装
- 天気パーティクルシステム実装
- Google Fontsを使用（Orbitron / Share Tech Mono / Nunito）
- Gitリポジトリ初期化

### 2026-04-01
- 開発ログ（本ファイル）を作成
- `A-App/development_log.md` によるコンテキスト管理ルール導入
- クロックアプリのファイル群（index.html, style.css, script.js）を `A-App/A-Clock/` に移動
- ディレクトリ構成を整理（A-App 配下にサブアプリを格納する方針）

---

## 次にやるべきこと / Next Steps (Pending)

> カオルさまから次の指示があるまでは以下は未確定

- [ ] 特に未指示

---

## デザイン・コーディングの好み / Preferences

- **デザイン方針**: スタイリッシュ・プレミアム感・モダン
- **テーマ**: サイバーパンク系が基本、他テーマも複数対応
- **フォント**: Google Fonts使用（Orbitron, Share Tech Mono, Nunito）
- **アニメーション**: 積極的に使用（マイクロアニメ推奨）
- **API**: Open-Meteo（無料・無認証）を使用中
- **コード分離**: HTML / CSS / JS のファイル分離を維持

---

## 備考・メモ / Notes

- 天気取得は渋川市（群馬県）固定: `lat=36.4950, lon=139.0033`
- Gitは初期化済みだが、リモートリポジトリ（GitHub等）の設定状況は未確認
- この `development_log.md` は会話の記憶が消えた際の引き継ぎ資料として機能する

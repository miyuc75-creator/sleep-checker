# 睡眠時間チェッカー

就寝時間と起床時間を入力するだけで睡眠時間を自動計算し、履歴として保存・確認できる Web アプリです。

## デモ

公開 URL: https://sleep-checker.vercel.app

GitHub: https://github.com/miyuc75-creator/sleep-checker

## 機能

- 睡眠日・就寝時間・起床時間の入力
- 日付をまたぐ睡眠時間の自動計算（例: 23:30 → 07:00 = 7時間30分）
- 「○時間○分」形式での結果表示
- LocalStorage による履歴の保存・一覧表示
- 履歴の個別削除・全削除
- 入力バリデーション・リセット
- レスポンシブ UI（PC・スマートフォン対応）

## 技術スタック

- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS 4
- LocalStorage

## 開発

```bash
npm install
npm run dev
```

[http://localhost:3000](http://localhost:3000) を開いて確認できます。

## デプロイ（Vercel）

1. [Vercel](https://vercel.com/new) にアクセス
2. GitHub リポジトリ `miyuc75-creator/sleep-checker` をインポート
3. フレームワークは Next.js が自動検出されます
4. 「Deploy」をクリック

## 使い方

1. 睡眠日・就寝時間・起床時間を入力
2. 「睡眠時間を計算する」をクリック
3. 結果を確認し「履歴に保存する」で記録
4. 下部の睡眠履歴から過去の記録を確認・削除

## ライセンス

MIT

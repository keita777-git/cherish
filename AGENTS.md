# AGENTS.md - Girls Bar Cherish

## プロジェクトの目的
架空店舗「Girls Bar Cherish（ガールズバー チェリッシュ）」のテストWebサイト。
参考デザイン（2段ヘッダー、大型英字透かし見出し、斜めカット写真配置、明朗なメニュー/料金枠、下部4連リンクカード、2列サイトマップフッター）を、実店舗写真の世界観（**西海岸コースタルブルー × サンセットローズ × ヘリンボーンウッド × ホワイトマーブル**）に合わせて構築しています。

## ディレクトリ構成
- `src/data/shop.mjs`: 店舗情報・料金システム・メニュー・キャスト8名・お知らせ・求人データの一元管理
- `src/styles/global.css`: CSS変数（色・フォント）と全ページ共通レスポンシブスタイル
- `src/layouts/BaseLayout.astro`: 共通HTMLシェル（Google Fonts・Header・Footer・ドロワー/トップ戻るJS）
- `src/components/`: `Header.astro`, `Footer.astro`, `SubpageHero.astro`, `WatermarkHeading.astro`, `CastSilhouette.astro`, `CastCard.astro`, `BottomPageLinks.astro`
- `src/pages/`: `index.astro`, `cast.astro`, `system.astro`, `menu.astro`, `mood.astro`, `shop.astro`, `recruit.astro`
- `public/images/`: 明るい世界観の雰囲気画像7点と `favicon.svg`
- `scripts/verify-site.mjs`: `dist/` に対する自動品質・リンク切れチェック

## コマンド一覧（Windows PowerShell）
- `npm.cmd run dev` : 開発サーバー起動
- `npm.cmd run build` : 静的ビルド（`dist/` へ出力）
- `npm.cmd run verify` : ビルド成果物の7ページ・内部リンク・画像・メタ検証
- `npm.cmd run preview` : ポート4321でビルド済みプレビューを起動

## 設計ガードレール
1. **西海岸コースタル＆サンセットローズトーンの維持**: `--bg-base: #E6EFF4` / `--bg-nav: #264B68` / `--accent: #C75272` / `--text-main: #1B3142` を基調とし、暗い黒背景へ戻さないこと（WCAG AA のコントラスト比を確保する）。
2. **データ一元管理**: 店舗名・料金・メニュー・キャスト情報は `src/data/shop.mjs` を正とし、ページ内にハードコードしないこと。
3. **キャスト写真の差し替え**: `CAST_LIST` の `photo` が `null` の場合はシルエットSVGを表示し、画像パスを入れるだけで自動切替される仕組みを維持すること。
4. **リンク切れゼロ**: `trailingSlash: 'always'` に合わせ、内部リンクは末尾スラッシュ付きで記述し、編集後は必ず `npm.cmd run build` と `npm.cmd run verify` を通すこと。
5. **TaskMemo / WORKLOG 連携**: 作業の区切りごとに本フォルダ直下の `WORKLOG.md` と `C:\Users\Keita\Desktop\taskmemo\tasks-data.js`（タスクID: `CHR-001`）を更新し、`node --check C:\Users\Keita\Desktop\taskmemo\tasks-data.js` を通すこと（絵文字・秘密情報は禁止）。

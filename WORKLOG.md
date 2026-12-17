# WORKLOG - Girls Bar Cherish

## Next Actions (未完了・次にやること)
- [ ] Web共有URL（`https://sazgo-133-201-24-160.run.pinggy-free.link/` ※Pinggy 60分間一時URL）またはローカルプレビュー（`http://localhost:4321/`）・LAN URL（`http://192.168.2.37:4321/`）をユーザーが確認し、デザイン・文言の修正フィードバックを受け付ける（固定URLが必要なら GitHub Pages 等へ公開）
- [ ] キャスト情報（源氏名・シフト・プロフィール・実写真）を用意し、`src/data/shop.mjs` を差し替える
- [ ] 定休日・単品ドリンク/ボトル/フード有無・SNS URL・求人要項・公開用本番ドメインを確定情報へ更新する

---

## 2026-12-18 00:43 (JST) / Antigravity
- **やったこと**:
  - 外部Webから閲覧できる共有URL再発行のため `astro.config.mjs` の `allowedHosts` へ `.lhr.life`, `.pinggy.link`, `.pinggy-free.link`, `.pinggy.net` を追加し、Pinggy SSH トンネル（`a.pinggy.io:443`）経由で `https://sazgo-133-201-24-160.run.pinggy-free.link/` を開通
  - アクセス地図（`src/data/shop.mjs` の `mapEmbedUrl` / `mapOpenUrl`）に郵便番号 `〒231-0033` と日本語固定 `hl=ja` を付与し、トップ `/`・店舗情報 `/shop/` の Google マップ埋め込み（簡易SVG地図からの差し替え済み）を最終整備
  - `npm.cmd run build`・`npm.cmd run verify` 実行後、Pinggy HTTPS 共有URLの `/`・`/menu/`・`/system/`・`/shop/` 全4ページで HTTP 200・実店舗情報・Googleマップ（`hl=ja`）・飲み放題 A/B/C set・料金表記の配信を確認
- **変更したファイル**:
  - `astro.config.mjs`, `src/data/shop.mjs`
- **本番反映の状況**: テストサイト（Pinggy HTTPS 共有URL `https://sazgo-133-201-24-160.run.pinggy-free.link/` 60分間一時公開、およびローカル `http://localhost:4321/` / LAN `http://192.168.2.37:4321/` で稼働中）
- **確認したこと**: 7ページビルド成功、`verify-site.mjs` 通過、Pinggy HTTPS 共有URLで `/`, `/menu/`, `/system/`, `/shop/` の HTTP 200・簡易SVG略図なし・`Blocked request` なしを確認
- **未完了・次にやること**: 共有URLでのユーザー確認、残りの確定情報反映、必要時の固定Web公開（GitHub Pages 等）対応

## 2026-12-18 00:33 (JST) / Antigravity
- **やったこと**:
  - ユーザー提供の飲み放題メニュー（A set 3,000円: キンミヤ・ジムビーム・各種カクテル・各種ソフトドリンク / B set ＋1,000円: 黒霧島・鍛高譚・吉四六・角・ジャックダニエル・メーカーズマーク追加 / C set ＋2,000円: 山﨑・白州追加）を `src/data/shop.mjs` の `MENU_DATA.nomihodai` として追加
  - `src/pages/menu.astro` 最上部に飲み放題3プランカード（`#nomihodai`）を追加してジャンプナビ・交互背景を整え、`src/styles/global.css` に `.nomihodai-grid` / `.nomihodai-card` スタイルを追加
  - `SYSTEM_DATA.mainPlans[0]`（SET料金）にも A set 内容と B set / C set アップグレード料金を連動反映
  - `npm.cmd run build`・`npm.cmd run verify` 実行後、`http://localhost:4321/menu/` と `/system/` での全銘柄・料金表記の配信を確認
- **変更したファイル**:
  - `src/data/shop.mjs`, `src/pages/menu.astro`, `src/styles/global.css`
- **本番反映の状況**: テストサイト（ローカルプレビュー `http://localhost:4321/` および LAN URL `http://192.168.2.37:4321/` で配信中）
- **確認したこと**: 7ページビルド成功、`verify-site.mjs` 通過、`/menu/` と `/system/` で全キーワード（A/B/C set、キンミヤ〜山﨑・白州、＋¥1,000/＋¥2,000）配信を確認
- **未完了・次にやること**: 単品ドリンク/ボトル/フード要否・定休日・キャスト情報・SNS URL・求人条件の確定反映

## 2026-12-18 00:31 (JST) / Antigravity
- **やったこと**:
  - ユーザー提供の確定料金システムを反映：SET料金（オールタイム60分 ¥3,000、ウイスキー・焼酎・カクテル・ソフトドリンク飲み放題＋カラオケ歌い放題）、キャストドリンク ¥1,000〜、TAX 10%・サービス料 10%、初回限定（「ホームページ見てきた！」と伝えた方は初回料金60分 ¥2,000＋テキーラサービス）
  - 未指定の仮項目（延長30分 ¥1,500、指名料 無料）を `SYSTEM_DATA.mainPlans` から外し、`src/data/shop.mjs` の飲み放題注意書き・お知らせ文言と `src/pages/index.astro` のヒーローピル・初回案内ボックス・メニュー紹介文を新料金へ統一
  - `npm.cmd run build`・`npm.cmd run verify` 実行後、`http://localhost:4321/` の `/`, `/system/`, `/menu/` で新表記反映と旧仮表記（`¥2,500`, `Webを見た`, `¥800〜`）除去を確認
- **変更したファイル**:
  - `src/data/shop.mjs`, `src/pages/index.astro`
- **本番反映の状況**: テストサイト（ローカルプレビュー `http://localhost:4321/` および LAN URL `http://192.168.2.37:4321/` で配信中）
- **確認したこと**: 7ページビルド成功、`verify-site.mjs` 通過、`/`, `/system/`, `/menu/` の新料金表記・旧仮表記ゼロを確認
- **未完了・次にやること**: 定休日・キャスト情報・メニュー詳細・SNS URL・求人条件・公開ドメインの確定情報反映

## 2026-12-18 00:28 (JST) / Antigravity
- **やったこと**:
  - ユーザー提供の店舗基本情報をサイト全体へ反映：`girls bar cherish`（ガールズバーチェリッシュ）、キャッチコピー「居心地の良いアットホームなガールズバーです」、`〒231-0033 神奈川県横浜市中区長者町7-114 AKビル2F`、`045-334-7067`、最寄3駅（ブルーライン伊勢佐木長者町駅・京急線日ノ出町駅 徒歩5分 / JR関内駅 徒歩7分）、営業時間 `19:00〜5:00`、席数 `カウンター13席`、支払い方法（現金・各種クレジットカード・電子決済・QRコード決済）、道案内目印（ドン・キホーテ伊勢佐木店を正面に右にまっすぐ、助六寿司を目印に階段2階）
  - `src/pages/index.astro` および `src/pages/shop.astro` のテスト用簡易SVG地図を、実住所の Google マップ埋め込み iframe と「Googleマップで開く」リンクへ差し替え（`src/styles/global.css` に `.map-embed` を追加）
  - `npm.cmd run build`・`npm.cmd run verify` を実行し、`http://localhost:4321/` および `http://192.168.2.37:4321/` の `/`・`/shop/` で UTF-8 の新情報配信を確認（Cloudflare Quick Tunnel は `trycloudflare.com` 側のDNS未解決状態が継続したため停止）
- **変更したファイル**:
  - `src/data/shop.mjs`, `src/styles/global.css`, `src/pages/index.astro`, `src/pages/shop.astro`, `src/pages/mood.astro`, `src/pages/cast.astro`, `src/pages/menu.astro`, `src/pages/system.astro`, `src/pages/recruit.astro`, `src/components/Footer.astro`
- **本番反映の状況**: テストサイト（ローカルプレビュー `http://localhost:4321/` および LAN URL `http://192.168.2.37:4321/` で配信中）
- **確認したこと**: 7ページビルド成功、`verify-site.mjs` 通過、ローカル・LANの `/`・`/shop/` で新基本情報・Googleマップ埋め込み・旧仮データ（桜木町/チェリッシュビル/045-000-1234/231-0000）除去を確認
- **未完了・次にやること**: 定休日・キャスト名/写真・料金/メニュー・SNS URL・求人条件の確定情報反映および本番公開設定

## 2026-12-16 16:16 (JST) / Antigravity
- **やったこと**:
  - ユーザー提供の店内実写2枚（カウンター側・ダーツ＆ピンク壁側）を `public/images/interior-counter.jpg`・`public/images/interior-darts.jpg` として配置し、店内の世界観（西海岸コースタルブルー壁 × サンセットダスティピンク壁 × ヘリンボーン木目 × ホワイトマーブルカウンター × ターコイズランプ × ダーツマシン）に合わせてサイト全体の背景・配色・テキストを刷新
  - `src/styles/global.css` でベース背景を淡いコースタルミスト（`#E6EFF4`）＋ターコイズ/サンセットローズ/ウッドゴールドの繊細なラジアルグラデーション、ナビバーをコースタルブルー（`#264B68`）、フッターをディープコースタル（`#1E3A52`）、アクセントをサンセットローズ（`#C75272`）へ変更し、交互セクション・ヒーロースクリム・システムバナー・下部リンク帯の階調を統一
  - `src/data/shop.mjs`、`src/pages/index.astro`、`src/pages/mood.astro`、`src/pages/shop.astro`、`src/pages/system.astro`、`src/components/SubpageHero.astro`、`src/components/Footer.astro`、`src/components/CastSilhouette.astro`、`src/layouts/BaseLayout.astro`、`public/images/favicon.svg`、`AGENTS.md` へ実店舗写真と新パレットを反映
  - `npm.cmd run build`・`npm.cmd run verify` 実行後、`http://localhost:4321/` と `https://coated-percent-commented-anytime.trycloudflare.com/` で HTML・CSS・画像2点の HTTP 200 配信を確認
- **変更したファイル**:
  - `public/images/interior-counter.jpg`, `public/images/interior-darts.jpg`, `public/images/favicon.svg`
  - `src/styles/global.css`, `src/data/shop.mjs`, `src/layouts/BaseLayout.astro`, `src/components/SubpageHero.astro`, `src/components/Footer.astro`, `src/components/CastSilhouette.astro`
  - `src/pages/index.astro`, `src/pages/mood.astro`, `src/pages/shop.astro`, `src/pages/system.astro`, `AGENTS.md`
- **本番反映の状況**: テストサイト（ローカルプレビュー `http://localhost:4321/` および共有URL `https://coated-percent-commented-anytime.trycloudflare.com/` で配信確認済み）
- **確認したこと**: 7ページビルド成功、`verify-site.mjs` 通過、共有URLにて `theme-color="#E6EFF4"`・CSS（`#e6eff4`, `#264b68`, `#c75272`）・`interior-counter.jpg` / `interior-darts.jpg` の HTTP 200 を確認
- **未完了・次にやること**: 共有URLでのユーザー目視確認および追加フィードバック反映

## 2026-12-16 16:01 (JST) / Antigravity
- **やったこと**:
  - ユーザー指定画像（`C:\Users\Keita\Desktop\S__225763351.jpg`、RGB(181, 222, 228) / `#B5DEE4`）の色に合わせてサイト全体のベース背景色・配色をパステル水色基調へ更新
  - `src/styles/global.css` の `:root` 変数（`--bg-base: #B5DEE4`, `--bg-soft: #D4EEF2`, `--bg-footer: #9CCFD8`, `--accent: #D45B35`, `--text-main: #1D343E`, `--text-muted: #354F5B` 等）とヘッダー・ヒーロースクリム・システムバナー・フォーム・ページトップバー・フッター・スマホ下部バーのハードコード色を統一
  - `BaseLayout.astro` の `theme-color`、`index.astro` / `shop.astro` の簡易マップSVG、`CastSilhouette.astro`、`favicon.svg`、`AGENTS.md` の配色表記を整合更新
  - 再ビルド（`npm.cmd run build`）・自動検証（`npm.cmd run verify`）・稼働中ローカルプレビュー（`http://localhost:4321/`）での HTML/CSS 配信確認を実施
- **変更したファイル**:
  - `src/styles/global.css`, `src/layouts/BaseLayout.astro`, `src/pages/index.astro`, `src/pages/shop.astro`, `src/components/CastSilhouette.astro`, `public/images/favicon.svg`, `AGENTS.md`
- **本番反映の状況**: テストサイト（ローカルプレビュー `http://localhost:4321/` で新ビルド配信を確認）
- **確認したこと**: 7ページビルド成功、`verify-site.mjs` 通過、プレビュー配信HTMLの `theme-color="#B5DEE4"` および CSS 内 `#b5dee4` 反映を確認
- **未完了・次にやること**: プレビューでのユーザー目視確認および追加フィードバック反映

## 2026-12-16 15:10 (JST) / Antigravity
- **やったこと**:
  - スマホ対応強化を実施：`package.json` の `dev`/`preview` へ `--host` 追加、`BaseLayout.astro` へスマホ用下部固定バー（`電話 / キャスト / 料金 / アクセス`）と `theme-color`/`format-detection`・ドロワー自動閉じ処理を追加、`Header.astro` ドロワー内へ SNS 3種を追加、`global.css` で 360px〜767px 幅の透かし見出し・ヒーローボタン・メニュー/店舗テーブル・iOS入力ズーム防止（`16px`）・下部バー余白を最適化
  - 再ビルド・検証（`npm.cmd run build`・`node scripts/verify-site.mjs`）後、`--host --port 4321` でプレビュー再起動し、`390x844` / `360x780` ブラウザ表示および Quick Tunnel 疎通を確認
- **変更したファイル**:
  - `package.json`, `src/layouts/BaseLayout.astro`, `src/components/Header.astro`, `src/styles/global.css`
- **本番反映の状況**: 一時共有トンネル稼働中（`https://coated-percent-commented-anytime.trycloudflare.com`）および LAN プレビュー（`http://192.168.2.37:4321/`）
- **確認したこと**: `390x844` / `360x780` で横スクロールはみ出しゼロ、下部固定バー・ドロワー内SNS・フッター余白・Quick Tunnel HTTP 200 を確認
- **未完了・次にやること**: スマホ実機確認後の修正フィードバック反映

## 2026-12-16 15:05 (JST) / Antigravity
- **やったこと**:
  - 外部共有に備えて `src/layouts/BaseLayout.astro` へ `noindex, nofollow` を追加し、`astro.config.mjs` で `.trycloudflare.com` ホストを許可
  - 再ビルド・検証（`npm.cmd run build`・`node scripts/verify-site.mjs`）後、プレビュー（ポート4321）と Cloudflare Quick Tunnel を起動し外部URLの HTTP 200 応答を確認
- **変更したファイル**:
  - `src/layouts/BaseLayout.astro`, `astro.config.mjs`
- **本番反映の状況**: 一時共有トンネル稼働中（`https://liability-jacket-creates-reference.trycloudflare.com`）
- **確認したこと**: `Invoke-WebRequest` にて HTTP 200・`Girls Bar Cherish`・`noindex, nofollow` を確認
- **未完了・次にやること**: 共有確認後のフィードバック反映、必要時のトンネル停止

## 2026-12-16 15:05 (JST) / Antigravity
- **やったこと**:
  - Girls Bar Cherish（ガールズバー チェリッシュ）のテストWebサイトを Astro 7 で新規構築
  - 参考画像4枚（TOP/MENU/SHOP/SYSTEM）のレイアウト構造を踏襲し、明るい「アイボリー × コーラルオレンジ・ベージュ」配色で全7ページ（`/`, `/cast/`, `/system/`, `/menu/`, `/mood/`, `/shop/`, `/recruit/`）を実装
  - 明るいトーンに統一した AI 生成イメージ画像7点と、差し替え前提のキャストシルエットSVGを作成
  - ビルド後の全ページ・リンク・画像・HTML基本メタを自動検証する `scripts/verify-site.mjs` と引き継ぎ3点セット（`WORKLOG.md`, `AGENTS.md`, `CLAUDE.md`）を整備
- **変更したファイル**:
  - `package.json`, `astro.config.mjs`
  - `src/data/shop.mjs`, `src/styles/global.css`
  - `src/layouts/BaseLayout.astro`, `src/components/*.astro`（7ファイル）
  - `src/pages/*.astro`（7ページ）
  - `public/images/*`（画像7点＋`favicon.svg`）
  - `scripts/verify-site.mjs`, `WORKLOG.md`, `AGENTS.md`, `CLAUDE.md`
- **本番反映の状況**: テストサイト（ローカルプレビュー用・未デプロイ）
- **確認したこと**: `npm.cmd run build`・`npm.cmd run verify`・実ブラウザプレビューでのPC/スマホ表示確認
- **未完了・次にやること**: ユーザーの実画面確認およびデザイン・文言修正要望の反映

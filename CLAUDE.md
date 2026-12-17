# CLAUDE.md - Girls Bar Cherish

作業を始める前に、必ず同じフォルダ直下の `AGENTS.md` と `WORKLOG.md`、および `C:\Users\Keita\Desktop\taskmemo\tasks-data.js`（タスクID: `CHR-001`）を確認してください。

## クイックコマンド（Windows PowerShell）
- ビルド: `npm.cmd run build`
- 自動検証: `npm.cmd run verify`
- プレビュー: `npm.cmd run preview`（`http://localhost:4321/`）
- TaskMemo構文確認: `node --check C:\Users\Keita\Desktop\taskmemo\tasks-data.js`

## 最重要ガードレール
- 配色は明るいアイボリー（`#FFFDF9`）× コーラルオレンジ（`#E86A42`）× ベージュ（`#FAF2E8`）基調を維持すること。
- 店舗データ・キャスト・メニュー・料金は `src/data/shop.mjs` で一元管理すること。
- 変更後は `npm.cmd run build` と `npm.cmd run verify` の両方を通し、`WORKLOG.md` と `tasks-data.js` を更新すること。

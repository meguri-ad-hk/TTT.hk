# Repository migration / 遷移指引

1. 在現有 repo 下載 ZIP 備份，或建立 tag / backup branch；確認 Pages 發布 branch、root/docs 設定、CNAME、其他網站檔案。
2. 先保留既有部署，將本包解壓後放到本地測試；在 Terminal 執行 `python3 -m http.server 8000`。
3. 確認 Lena、LINN 對戰、音效、US、比分、Safari 尺寸，再替換 TTT 專用 repo 發布目錄的內容。不要刪除 `.git`、其他網站、域名或 workflows。
4. 將本包內 `index.html`, `js`, `css`, `assets`, `config`, `docs`, `tests`, `.nojekyll`, README 上載至同一發布根目錄。不要額外套多一層版本 folder。
5. 公開入口 `./`；LINN 測試入口 `./?opponent=linn`（公網非私密）。如 LINN 必須保密，請勿發布此合併包；本次沒有另附 public-only ZIP。
6. 舊 `ttt-beta`, `ttt-beta2`, `ttt-beta2r` 等 URL 會失效；先通知試玩者，或自行保留 redirect。
7. 日後只改 master source；使用 Git tag 作版本備份，不再新增版本 folder。

原有 RPG/foundation 等未驗收模組並非此 Combat release 內容，必須在舊 repo 備份保留，不應刪除唯一副本。

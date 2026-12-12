TTT / 乒乓魂 — Vertical Slice 01 Public Playtest Candidate RC1

部署：解壓 ZIP，將整個 ttt-beta/ 資料夾上載到原有 GitHub Pages 發布根目錄（與 gameplay/ 同級）。不要覆蓋原有 index.html、gameplay/、foundation/、ttt-compare/。保留 shared/ 及所有檔名。入口：原有 Pages 網址 + /ttt-beta/。本機可在解壓的父資料夾執行 python -m http.server 8000，再開 http://localhost:8000/ttt-beta/。

範圍：Stage 1-1 鴨寮街完整可玩；Stage 1-2 嘉頓山及 1-3 歌和老街是故事預覽。角色命名、三人隊伍展示、主角裝備及訓練、六區落點、魂能與自訂戰術、勝負獎勵、存檔及 MP 補充。伙伴參戰與外觀自訂尚未實作。普通 NPC Lena 取代內部 LINN；保留 R05 戰鬥公式及6分制、三局兩勝、三次己方發球充滿魂能。初次勝利60 EXP及2 TP，重玩不重複首勝獎勵。練習賽不扣MP或發獎。重新載入未完賽事退回MP。

美術：A 原有高品質 Chibi，B 生產限制（普通擊球及得失分不使用全屏Cut-in；必殺共用插畫，重點演出上限1.35秒）。取消 A/B/C 版本選擇。保留候選香港插畫，並非地理逐棟還原。N/R/SR 裝備可用，SSR/UR 框架展示。沒有付費、帳戶或自動上傳意見。進度留在當前瀏覽器；清除網站資料會失去進度。試玩意見可複製，自行傳給開發者。

公開隔離：沒有 LINN 已知專用資產或選項；未核實的舊音樂／錄音不在此包。新的短循環 chiptune 與擊球、反彈等聲音由程式合成，預設靜音，可在比賽選單開啟。仍需發佈者確認保留的原有美術、品牌元素及其他權利；不應將這份技術候選包視為權利審核完成。

發布前：在實際 GitHub Pages 網址以 iPhone Safari 完成 Stage 1-1 一次、確認聲音及存檔、退出後再次進入。測試環境限制網址導航，Chromium QA 以內嵌相同資源及測試存檔適配器進行，實際網址與 iPhone Safari 尚未測試。推薦先少量玩家測試，再擴大；並非完整三關正式 beta。

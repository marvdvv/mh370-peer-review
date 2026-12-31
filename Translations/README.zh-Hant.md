# MH370 漂流模擬：開源資料、應用程式與報告

![Ocean Backtrack 在印度洋上回溯 MH370 殘骸的漂流路徑](../Images/hero.png)

## 以您的語言閱讀本頁

[English](../README.md) · [简体中文](README.zh-Hans.md) · [Bahasa Melayu](README.ms.md) · [Bahasa Indonesia](README.id.md) · [हिन्दी](README.hi.md) · [தமிழ்](README.ta.md) · [Français](README.fr.md) · [Українська](README.uk.md) · [Русский](README.ru.md) · [Nederlands](README.nl.md) · [فارسی](README.fa.md)

**親自沿著印度洋回溯馬來西亞航空 MH370 班機殘骸的漂流路徑！** 這次開源的資料包含完成的應用程式、附圖報告，以及同儕審查所需的所有檔案；同儕審查此前已多次成功進行。

**MH370 在馬爾地夫附近。** 這是這項突破性新調查所得出的結論，主持調查的首席研究員僅以 Adam 之名為人所知。海洋學、計算海洋學和航空資料分析領域的專業人士已根據這些資料審閱並確認 MH370 的大致位置。這項結論所依據的，正是這個公開儲存庫中收集的研究。

## 下載應用程式 — 需要 Golden Gate 27.3.1 (26C91)

1. 下載 [**Ocean-Backtrack.zip**](https://github.com/marvdvv/mh370-peer-review/releases/latest/download/Ocean-Backtrack.zip)（193 MB）。
2. 按兩下該檔案，然後將 **Ocean Backtrack** 拖到「應用程式」檔案夾。
3. 打開應用程式。如果 macOS 在第一次打開時加以阻擋，請前往「系統設定」的「隱私權與安全性」，然後選擇**強制打開**。

\*沒有網路連線也能使用。

## 投放您自己的浮標

![在 Ocean Backtrack 中投放浮標](../Images/drop-a-buoy.png)

1. 按下**投放浮標**。
2. 點一下海面。
3. 看看海流會把它帶到哪裡。若要改為往回追溯，請選擇**它從哪裡來？**

## 研究發現

| 問題 | 結果 |
|---|---|
| 追溯了什麼？ | 20 件經官方歸屬於該班機的殘骸 |
| 計算了多少條路徑？ | 1,440 |
| 有多少條通過重複檢驗？ | 124 |
| 這些路徑往回通向哪個方向？ | 124 條中有 121 條的終點位於殘骸發現地點以北（準確率 97.58%） |
| 有多少個已儲存的模型點位於 Kudahuvadhoo 與 Gaadhiffushi 連線 110 英里以內？ | 37 個：36 個來自較早的兩組計算，1 個來自未通過重複檢驗的路徑 |
| 搜尋計畫從哪裡開始？ | Gaadhiffushi 外海的 G 區：北緯 2.0–2.2°，東經 73.2–73.4° |

## 閱讀報告

| 報告 | 內容 |
|---|---|
| [最終研究報告](../Reports/Final%20Research%20Report.pdf) | 馬爾地夫座標、地圖、衛星研究與滑翔指南 |
| [漂流研究](../Reports/Drift%20Study.pdf) | 殘骸的追溯方法，附所有圖表 |
| [滑翔指南](../Reports/Glide%20Guide.pdf) | 波音 777 在沒有引擎動力時能飛多遠 |
| [資料來源彙編](../Reports/Source%20Dossier.pdf) | 目擊者證詞及各份證詞的發表出處 |

## 自行重現這項研究

所有組成部分，包括殘骸清單、精確的配置設定、計算程式碼和已儲存的路徑，都記錄在 [Replicate](../Replicate/README.md) 中。整個過程均可重現；不過，凡是使用公開 AI 模型或軟體的人都應注意，安全防護機制可能會限制輸出內容，進而可能損害研究與資料集的完整性。所有數學運算都可以用紙筆完成，以確認過去根本無法得出的結果。

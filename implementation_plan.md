# 實作計畫 (Implementation Plan)：《殘響：粒子記憶》作品官網

依據 `PRD.md` 規劃。

## 1. 檔案目錄結構

```
reverberation/
├── PRD.md                   企劃規格
├── implementation_plan.md   本計畫
├── index.html               首頁
├── concept.html             作品概念
├── experience.html          互動體驗
├── exhibition.html          展覽資訊
├── style.css                全站共用樣式
├── script.js                全站共用互動
└── img/                     圖片與影片素材
```

沒有 `package.json`，也沒有任何前端框架檔案。

## 2. 色彩變數與 RWD 斷點

`:root` 定義「白底」色票，`[data-view="organic"]` 覆寫成「寫實」色票。元件只使用變數，所以切換時只需要改 `<html>` 上的一個屬性。

| 變數 | 用途 |
|---|---|
| `--bg` | 頁面背景 |
| `--text`、`--text-soft` | 主要、次要文字 |
| `--line` | 分隔線與邊框 |
| `--primary` | 連結、按鈕、目前頁面 |
| `--dish-a`、`--dish-b`、`--dish-c` | 三個培養皿的代表色 |

| 斷點 | 版面 |
|---|---|
| 769px 以上 | 橫向導覽列、多欄排版 |
| 768px 以下 | 漢堡選單、單欄排版；首頁的培養皿改為一大兩小 |

## 3. 各頁區塊與 script.js

| 頁面 | 區塊順序 |
|---|---|
| `index.html` | `.hero` → `.intro` → `.film` → `.visit` |
| `concept.html` | `.page-head` → `.versus` → 觀察 → `.trace` → `.closing` |
| `experience.html` | `.page-head` → `.filters` + `.reactions` → `.views` → `.sounds` |
| `exhibition.html` | `.page-head` → `.facts` → `.booth` → `.outputs` → `.faq` |

跨頁導覽：4 個頁面使用同一段 `<header>`，只有 `active` 的位置不同。

`script.js` 的功能依序為：

1. 切換觀看：改變 `data-view`，用 `localStorage` 記住選擇
2. 漢堡選單開合
3. 回到頂端
4. 培養皿計時器（只有首頁）
5. 分類篩選（只有互動體驗頁）
6. FAQ 展開（只有展覽資訊頁）
7. 圖片放大

4～7 都先確認元素存在才執行，避免在其他頁面報錯。

## 4. 圖片素材清單

全部取自作品畫面，不另外用 AI 生成。

| 檔名 | 畫面 | 比例 |
|---|---|---|
| `dish-a-digital.jpg`、`dish-b-digital.jpg`、`dish-c-digital.jpg` | 白底風格的三個培養皿 | 1:1 |
| `dish-a-organic.jpg`、`dish-b-organic.jpg`、`dish-c-organic.jpg` | 寫實風格的三個培養皿 | 1:1 |
| `a-near.jpg` | A：黏菌朝手靠近 | 1:1 |
| `a-scatter.jpg` | A：揮太快，網散開 | 1:1 |
| `b-retreat.jpg` | B：黏菌避開手的光 | 1:1 |
| `c-fast.jpg` | C：時間加速 | 1:1 |
| `trace.jpg` | 木頭上的黏菌軌跡 | 1:1 |
| `booth.jpg` | 觀察箱結構圖 | 約 10:9 |
| `poster.jpg` | A2 展覽海報 | 1:1.41 |
| `intro.mp4`、`intro-cover.jpg` | 作品介紹影片與封面 | 16:9 |
| `wall.jpg` | 首頁背景的牆面質感，取自海報 | 約 8:5 |
| `favicon.png` | 分頁圖示 | 1:1 |

## 5. 待確認事項

- [ ] 展出日期、開放時間與地點是否與系上最終公告一致
- [ ] 展出後是否補上現場照片

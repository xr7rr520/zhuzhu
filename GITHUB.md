# 用 GitHub Pages 永久打開注注樂園

完成後網址會是：

`https://你的帳號.github.io/zhuzhu/`

用 iPad 的 **Safari** 打開這個網址，再「加入主畫面」。

## 一、註冊 GitHub

1. 用電腦或 iPad 的 Safari 打開 https://github.com/signup
2. 設定帳號、驗證信箱。
3. 帳號名稱以後會出現在網址裡，盡量用英文，例如 `renato-rios`。

## 二、新建資料庫

1. 登入後點右上角 `+` → **New repository**
2. Repository name 填：`zhuzhu`
3. 選 **Public**（免費公開頁面最單純）
4. 不要勾 Add README（我們自己有檔案）
5. 按 **Create repository**

## 三、上傳檔案

把 `zhuyin-kids-app` **裡面的檔案**傳到倉庫「最外層」，不要再套一層資料夾。

至少要有：

- `index.html`
- `styles.css`
- `app.js`
- `data.js`
- `strokes-official.js`
- `stroke-teacher.js`
- `manifest.json`
- `sw.js`
- `icon-192.png`
- `icon-512.png`
- `apple-touch-icon.png`

### 用電腦上傳（最順）

1. 進入剛建好的 `zhuzhu` 倉庫
2. 點 **uploading an existing file**
3. 把上面那些檔案一次拖進去
4. 下方 Commit 訊息寫 `上傳注注樂園`
5. 按 **Commit changes**

### 只用 iPad

GitHub 網頁在 Safari 也可以上傳，但一次選檔比較慢。請用 Safari 開 GitHub，不要用 GitHub App。步驟同上。

## 四、打開 Pages

1. 倉庫上方點 **Settings**
2. 左側點 **Pages**
3. Build and deployment → Source 選 **Deploy from a branch**
4. Branch 選 `main`，資料夾選 `/ (root)`
5. 按 **Save**
6. 等 1～3 分鐘，同一頁會出現：

   `Your site is live at https://你的帳號.github.io/zhuzhu/`

若還沒出現，重新整理 Settings → Pages。第一次有時要等久一點。

## 五、裝到 iPad

1. 打開 **Safari**（指南針）
2. 貼上 `https://你的帳號.github.io/zhuzhu/`
3. 確認看得到「注注樂園」
4. 分享 → 往下找 **加入主畫面**
5. 名稱填「注注樂園」

## 六、以後要改內容

再上傳新檔案，選 **Commit changes** 覆蓋即可。等一兩分鐘，用 Safari 打開同一網址會是新版。主畫面圖示不用重加。

## 常見狀況

- 打開是 404：檔案不在倉庫最外層，或 `index.html` 被放進子資料夾。
- 還是舊畫面：等兩分鐘，或 Safari 重新整理。
- 沒有「加入主畫面」：一定要用 Safari，不能用 Grok 內建瀏覽器。
- 不想公開原始碼：改用 Netlify 並把網站設成不公開清單；GitHub 免費 Pages 用 Public 最省事。這個 App 沒有孩子個資，公開沒問題。

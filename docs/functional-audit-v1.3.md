# v1.3 功能完整性審核（2026-12-21）

方法：無頭 Chromium 經 CDP 實際點擊操作（tests/functional-audit.mjs，本地伺服器 127.0.0.1:8931），唔只 selftest。結果：72 項 PASS、0 FAIL、頁面錯誤 none。

## 修復咗嘅 bug
- **題庫懶載入失效（嚴重）**：data-core.js 用 `const JQ_QUESTIONS={}`，題庫檔寫 `globalThis.JQ_QUESTIONS`，係兩個唔同物件，瀏覽器入面工作紙／模擬卷／第二遊戲／離線包載入題庫永遠得 0 題（Node 測試用 require 測唔到）。修復：core 改 `globalThis.JQ_QUESTIONS=globalThis.JQ_QUESTIONS||{}`，加回歸測試斷言唔准再用 const。修復後實測 loadQuestions('math')=72 題、全科 1224 題六題型齊。

## 逐項清單
- [x] route home
- [x] route subjects
- [x] route games
- [x] route review
- [x] route me
- [x] route support
- [x] route settings
- [x] route parent
- [x] route planner
- [x] route flashcards
- [x] route search
- [x] route teacher
- [x] route mastery
- [x] route transition
- [x] route guide
- [x] route feedback
- [x] route calm
- [x] route ai
- [x] onboarding shown
- [x] onboard grade S2
- [x] onboarding done hides
- [x] mood tired count5
- [x] 17 subjects x6 tabs render
- [x] notes search filters :: visible=1
- [x] notes fav toggles
- [x] notes sections
- [x] checklist toggle+progress
- [x] question bank 1224 six kinds :: 1224 mc/fill/match/order/short/scenario 
- [x] worksheet generated one-by-one
- [x] worksheet hint 3 levels
- [x] worksheet next question
- [x] worksheet submit feedback+stars
- [x] dictation wordset loads
- [x] dictation reveal+check correct :: ans=記敘
- [x] dictation skip
- [x] 34 games render
- [x] game complete match (chi)
- [x] game complete order (math)
- [x] game complete classify (sci)
- [x] game complete sim (ces)
- [x] game complete scenario (pe)
- [x] game2 playable to feedback :: 🎲 語文挑戰站
- [x] planner makes 3 steps/day :: 🗓 溫習計劃器
- [x] flashcards render
- [x] flashcard know schedules
- [x] mastery renders 17
- [x] mock generated one-by-one
- [x] mock submit feedback
- [x] teacher code+QR canvas :: JQ-00000AQY-7
- [x] teacher code entry opens worksheet :: 🧑‍🏫 教師派卷碼
- [x] parent weekly report
- [x] global search results
- [x] AI local check honest
- [x] BYOK save local only
- [x] AI preview before send :: 商
- [x] SEN toggles apply classes :: big contrast dark soft reduce-motion ruler focus
- [x] language en switches
- [x] language hans switches
- [x] advanced mode
- [x] profile add
- [x] profile switch
- [x] offline packs 17 buttons
- [x] offline pack generates :: 中國語文 離線包已下載（38 KB，含 72 題）。
- [x] transition checklist saves
- [x] guide renders
- [x] feedback text generated local
- [x] backup export strips keys
- [x] export/import controls
- [x] backup import applies, keeps local keys :: stars=99
- [x] calm timer starts
- [x] review empty state
- [x] no horizontal overflow :: 390/390

## 未驗（真機）
真 iPhone/iPad 朗讀有聲、語音輸入、螢幕閱讀器、真列印 A4、PWA 安裝、Safari 安全區、真 AI Key 連線、商標查冊——未驗，唔聲稱完美。AI 改卷只驗本機檢查、BYOK 儲存同傳送前預覽（預覽唔顯示 Key），冇用真 Key 傳送。

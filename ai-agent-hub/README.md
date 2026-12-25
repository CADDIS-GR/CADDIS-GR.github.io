# AI AGENT HUB · CADDIS-GR

에이전트 AI를 한 화면에 모아 놓고 탭 한 번으로 바로 여는 런처 허브 (정적 페이지, GitHub Pages).

**Live:** https://caddis-gr.github.io/ai-agent-hub/

## 기본 카드 (5)

| 이름 | 서비스 | 운영사 | 주소 |
|---|---|---|---|
| 뮤즈 | Muse | Meta | https://muse.ai/ |
| 듀엣 | Claude Duet | Anthropic | https://claude.ai/duet |
| 닷츠 | dots | OpenAI | https://chatgpt.com/dots |
| 피서 | Pickle | Pickle | https://pickle.com/ko |
| 제미나이 | Gemini | Google | https://gemini.google.com/ |

## 기능

- 빠른 검색, 카테고리 필터(`전체` · `비서·일상` · `업무·생산성` · `리서치·검색` · `★ 내 즐겨찾기`)
- ★ 즐겨찾기 — 맨 위에 고정 (localStorage)
- ＋ 에이전트 추가 — 이름·주소·설명·분류·태그로 카드 추가, 직접 추가한 카드 삭제 가능
- 기본 상태로 초기화 (즐겨찾기 + 직접 추가 카드 삭제)
- 라이트 / 다크 모드, iPhone·iPad·데스크톱 반응형
- iOS Safari '홈 화면에 추가' 대응: `manifest.json`, `apple-touch-icon.png`(180), 아이콘 192/512/마스커블, `apple-mobile-web-app-*` 메타, 오프라인 캐시(`sw.js`)

## 파일

```
index.html
assets/style.css · assets/app.js
manifest.json · sw.js
icons/ (apple-touch-icon, 192, 512, maskable, favicon)
```

개인정보는 저장하지 않으며, 즐겨찾기·추가 카드는 사용자 기기의 브라우저(localStorage)에만 남습니다.

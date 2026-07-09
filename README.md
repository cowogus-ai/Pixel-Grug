# Pixel Grug — Landing Page

> **Tiny Pixel Stories for Better Days.**
> 매일 한 문장, 한 개의 픽셀 캐릭터, 그리고 작은 미소.

AI가 매일 새로운 픽셀 친구를 만들어 주는 감성 마이크로 저널 앱 **Pixel Grug**의 제품 소개 랜딩페이지입니다. 순수 HTML/CSS/JS로 제작되었으며, 디자인 테마는 **Anthropic Light / Dark Theme**를 따릅니다.

## 미리보기

![Pixel Grug 히어로 캐릭터](assets/hero-dragon.png)

## 기술 스택

- **HTML5** — 시맨틱 마크업 + `data-i18n` 기반 다국어 마크업
- **CSS3** — CSS 커스텀 프로퍼티(디자인 토큰), Grid/Flex 레이아웃, 라이트/다크 테마, 반응형
- **Vanilla JavaScript** — i18n, 테마 전환, 모바일 메뉴, 스크롤 리빌, Daily Pixel 데모
- **Google Fonts** — Fraunces(세리프), Inter(산세리프), Press Start 2P(픽셀)
- **AI 픽셀아트 에셋** — 생성형 이미지로 캐릭터/오브젝트 제작

## 프로젝트 구조

```
Pixel-Grug/
├── index.html          # 12개 섹션 시맨틱 마크업 + 언어/테마 컨트롤
├── css/
│   └── styles.css      # 라이트/다크 디자인 토큰 + 전체 스타일 + 반응형
├── js/
│   ├── i18n.js         # 한국어/영어/일본어 번역 사전 및 언어 전환
│   ├── theme.js        # 라이트/다크 테마 전환
│   └── main.js         # 모바일 메뉴, 스크롤 리빌, Daily Pixel 데모
├── assets/             # AI 생성 픽셀아트 이미지 (8종)
├── ref/                # 제품 기획 스펙 문서
└── README.md
```

## 이번 작업 주요 내용

### 다국어 지원 (i18n)

- **지원 언어**: 한국어(KO) · 영어(EN) · 일본어(JP)
- 네비게이션 **KO | EN | JP** 세그먼트 버튼으로 즉시 전환
- 전체 섹션 텍스트, `title`/`meta description`, `aria-label`, 이미지 `alt` 번역
- Daily Pixel 데모 캐릭터 이름·문장도 언어별로 변경
- 선택 언어는 `localStorage`(`pixel-grug-lang`)에 저장, 브라우저 언어 자동 감지 지원

### 다크 테마

- **Light / Dark** 텍스트 버튼으로 테마 전환
- Anthropic 톤을 유지한 웜 다크 팔레트 (`html[data-theme="dark"]`)
- 시스템 다크 모드 자동 감지 + FOUC 방지 인라인 스크립트
- 선택 테마는 `localStorage`(`pixel-grug-theme`)에 저장

### UI 컨트롤

- 네비게이션 우측에 언어 선택 pill + 테마 토글 pill 배치
- 활성 언어는 피치/살몬색 원형 하이라이트로 표시
- 모바일(720px 이하)에서도 컨트롤 접근 가능

## 디자인 (Anthropic Light / Dark Theme)

CSS 커스텀 프로퍼티로 라이트/다크 디자인 토큰을 정의했습니다.

| 항목 | 라이트 | 다크 |
| --- | --- | --- |
| 배경 | 웜 아이보리 `#F0EEE6` | 웜 차콜 `#1A1915` |
| 카드 | `#FAF9F5` | `#2A2822` |
| 텍스트 | 잉크 `#1A1915` | `#F4F1E9` |
| 액센트 | 클레이·코랄 `#CC785C` | `#D4917A` |
| 폰트 | Fraunces · Inter · Press Start 2P | 동일 |

## 주요 섹션

1. **고정 네비게이션** — 스크롤 시 배경/그림자 변화 + 언어/테마 컨트롤
2. **히어로** — 인터랙티브 "오늘의 픽셀" 카드 + CTA
3. **앱 소개** — 인용 블록 + 3단계 루틴
4. **핵심 컨셉** — "AI가 매일 새로운 픽셀 친구를 만들어 준다" (다크 대비 섹션)
5. **주요 기능 6종** — Daily Pixel / Tiny Wisdom / Pixel Collection / AI Variation / Widget / Share Card
6. **AI 픽셀 갤러리** — Character / Object / Nature / Emotion
7. **디자인 철학** — "하루 10초, 그것이면 충분합니다"
8. **타겟 사용자** — 레퍼런스 앱 태그 포함 4종
9. **차별화 포인트** — 기존 명언 앱 vs Pixel Grug 대비
10. **기술 스택** — Front-end / AI / Backend
11. **장기 비전** — Duolingo 인용 + 최종 CTA
12. **푸터**

## 인터랙션 (JavaScript)

- **다국어 전환** — `i18n.js`의 `applyLanguage()`로 DOM 텍스트/HTML/속성 일괄 갱신
- **테마 전환** — `theme.js`의 `setTheme()`로 `data-theme` 속성 및 라벨 갱신
- **모바일 햄버거 메뉴** — 토글 + 접근성(`aria-expanded`) 속성
- **스크롤 리빌** — `IntersectionObserver` 기반 페이드/슬라이드 등장
- **네비 스크롤 상태** — 스크롤 위치에 따른 배경/그림자 전환
- **Daily Pixel 데모** — "다른 친구 만나기" 버튼으로 6종 캐릭터/문장 순환 (언어별 데이터, 이미지 프리로드)

## 접근성 / 반응형

- 모바일 우선 반응형 (브레이크포인트 720 / 960px)
- `html[lang]` 동적 갱신, 컨트롤 `aria-pressed` / `aria-label` 지원
- 이미지 `alt` 텍스트, 시맨틱 태그 사용
- `prefers-reduced-motion` 대응으로 모션 최소화 옵션 지원

## 실행 방법

정적 파일이므로 로컬 서버로 실행하는 것을 권장합니다. (`file://`로 열면 일부 기능이 제한될 수 있습니다.)

```bash
# 프로젝트 루트에서
python -m http.server 8123
# 브라우저에서 http://localhost:8123 접속
```

## 개발 과정 및 오류 수정 사항

### 초기 랜딩페이지

- **모바일 히어로 카드 가로 오버플로우 수정**
  - 증상: 모바일 뷰에서 "오늘의 픽셀" 카드가 컨테이너보다 넓어 우측이 잘림.
  - 해결: `.hero__visual { min-width: 0 }`, `.daily-card { max-width: 100% }` 적용.

- **모바일 타이포/패딩 정리**
  - 증상: 인용문/카드 텍스트가 뷰포트 우측에 과도하게 붙음.
  - 해결: 모바일에서 히어로 타이틀·인용문 폰트 크기와 카드 패딩 축소.

### 다국어 · 다크 테마 추가 작업

- **언어/테마 전환 버튼 미동작 (`i18n.js` 구문 오류)**
  - 증상: KO/EN/JP 클릭 및 Light/Dark 전환 시 아무 반응 없음.
  - 원인: `i18n.js`의 `applyLanguage()` 함수에서 `try/catch` 블록이 깨져 스크립트 전체가 파싱 실패.
  - 해결: 구문 오류 수정, 이벤트 위임 방식으로 클릭 핸들러 안정화.

- **네비게이션 레이아웃 클릭 차단**
  - 증상: 언어/테마 버튼이 보이지만 클릭이 먹지 않는 경우 발생.
  - 원인: 메뉴 링크 영역이 컨트롤 버튼과 겹칠 수 있는 flex 레이아웃.
  - 해결: `nav__end` / `nav__controls` 구조 분리, `z-index` 및 `pointer-events` 정리.

- **다크 테마 CSS 블록 누락**
  - 증상: 다크 테마 토큰 추가 중 `html[data-theme="dark"]` 닫는 괄호 누락으로 스타일 일부 비정상.
  - 해결: CSS 블록 구조 정리, 하드코딩 색상을 CSS 변수로 통일.

- **브라우저 캐시로 구버전 JS 로드**
  - 증상: 수정 후에도 이전 동작이 유지됨.
  - 해결: 스크립트에 캐시 버스팅(`?v=2`) 적용, 강력 새로고침 안내.

- **`file://` 프로토콜 접근 시 기능 제한**
  - 증상: `index.html`을 파일로 직접 열면 스크립트/저장소 동작이 불안정할 수 있음.
  - 해결: `python -m http.server` 로컬 서버 사용 권장.

## 라이선스

이 프로젝트는 학습/데모 목적으로 제작되었습니다.

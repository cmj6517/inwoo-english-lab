# 🐉 인우의 드래곤 잉글리시 놀이터 (Inwoo's Dragon English Lab)

8세 최인우(초등 저학년, Star Reading GE 2.1 · IRL 1.2 · ORF 48 WPM · Vocab 76/100)를 위한
**신나는 영어 말하기 · 읽기 놀이터**. `2026-12-20` 원어민 리딩·회화 프로그램 PDF(4쪽)를 바탕으로 만들었습니다.

> “영어를 다시 좋아하게 만드는 것이 첫 번째 목표입니다. 실력은 그다음에 자연스럽게 따라옵니다.”

- **숙제 0 · 시험 0 · 빨간펜 0** — 철자 테스트, 단어 퀴즈, 점수·등급·순위, 압박 타이머 없음
- **Recasting + Specific Praise + Open-ended Questions** — “Why do you think…?”, “What would you do?”, 5초 기다리기, 1-word starter chips
- **모든 기록은 이 기기 안에만** — `localStorage` (`inwoo-lab.*`). 외부 계정 · 업로드 · 추적 없음

## 구성 (5개 탭)

1. **🐉 드래곤 어드벤처** — 4개 이야기 × 4장면(총 16장면). 장면마다 손그림 느낌의 인라인 SVG, GE 1.5–2.5 영어 본문,
   Web Speech API 읽어주기(Normal 0.95× / Slow 0.78× / Replay), 열린 질문, 2–3개 선택지(모든 선택이 앞으로!),
   1-word helper chips, **Dragon Recast** 말풍선(+100 Dragon LV, LV 1000 목표), 로컬 전용 Voice Recorder(MediaRecorder).
   - *Dragon LV 1000!* · *The Mystery of the Missing Toast* · *Are the Bad Guys Really Bad?* · *Press Start! Pixel Boss*
2. **📚 인우의 원서 책장** — PDF 2쪽의 14권 그대로. `혼자 읽기 (AR 1.3–2.7)` / `함께 읽기 (AR 2.3–3.5)` /
   `튜터가 읽어주기 (AR 2.9–4.1)` / `⭐ 내가 고른 책` 필터, AR 배지, 한국어 소개, 클릭해서 듣는 영어 “Q” 질문,
   `내가 골랐어! ⭐` 북마크(localStorage).
3. **🎭 역할극 & 질문 게임** — 역할(Detective / Dragon Rider / Secret Robot / Funny Villain) · 상황 6개 · 첫 문장 5개를
   골라 뽑는 역할극 미션 카드(전체 듣기·섞기·칭찬 받기), 그리고 인우가 직접 질문을 만드는 `Why / What / Where / If you were...`
   질문 게임(엄마·튜터에게 묻기).
4. **⏰ 30분 수업 루틴** — Warm-up 5m → Read Together 13m → Talk & Play 8m → Wrap-up 4m 시각 가이드, 참고용 카운트업
   타이머(시작/잠깐 멈춤/처음으로), 5초 기다려 주기 도우미 + If-he-freezes 문장, 구체 칭찬 스티커 3종 체크리스트(+ 직접 추가).
5. **💌 부모·튜터 가이드** — PDF 3쪽 **Tutor Brief(English)** 원클릭 복사(+ 인사 메시지만 복사, 미리보기),
   집에서 10분 오디오북 루틴(PDF 4쪽), 원어민 플랫폼 4종 비교(캠블리 키즈 추천 1순위 · 노바키드 · 링글 틴즈 · EBSpeak 주니어,
   가격은 2026-12-20 PDF 참고값), 추천 이유, 결제 팁, 첫 수업 준비 체크리스트.

## 게임처럼 즐기는 요소 (모두 칭찬·발견으로만 — 잃는 것 없음!)

- **드래곤 진화 진행 바** — 상단에 고정된 진화 바: 🥚 Egg → 🐣 Baby Dragon (LV 200) → 🐉 Sky Rider (LV 600) → 👑 Dragon LV 1000!
- **배지 보관함 드로어** — 8종 수집형 SVG 배지(*Dragon Friend, Clue Finder, Why Master, Voice Hero, Story Teller, Book Picker, Role-Play Star, LV 1000 Legend*). 배지를 얻을 때마다 토스트 + 색종이 + 응원 멜로디.
- **Web Audio 효과음** — 부화 팝, 레벨업 차임, 카드 플립, 드래곤 응원(합성음만 사용, 오디오 파일 없음). 헤더의 🔊/🔇 버튼으로 언제든 끄고 켤 수 있어요.
- **색종이 + 통통 튀는 애니메이션 + 드래곤 마스코트 반응**(cheer / happy wiggle / wave, 말풍선 멘트).
- 어떤 경우에도 빨간펜·X표·오답·게임오버·감점은 없어요. LV와 배지는 줄어들지 않아요.

## 파일

- `index.html` — 화면 뼈대
- `styles.css` — 따뜻한 그림책 팔레트(forest `#1F5C4B`, gold `#F5B73B`, cream `#FFFBF2`, teal `#2A8C82`), 모바일 우선
- `data.js` — 이야기 16장면 + SVG 일러스트 16점, 책 14권, 역할극·질문 데이터, 수업 루틴, Tutor Brief 원문
- `app.js` — 탭·읽어주기·Recast·LV·녹음·타이머·스티커·복사 로직

정적 사이트입니다. 빌드 과정 없이 **GitHub Pages**(main / root → `https://cmj6517.github.io/inwoo-english-lab/`)와 **Vercel**(`vercel.json` 포함: cleanUrls, 보안 헤더)에 그대로 배포됩니다.

- Vercel 1-click Import: `https://vercel.com/new/import?s=https%3A%2F%2Fgithub.com%2Fcmj6517%2Finwoo-english-lab`
- 프로젝트 설정: Framework Preset `Other`, Build Command 없음, Output Directory `.` (루트)

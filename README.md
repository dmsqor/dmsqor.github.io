# Signal & Sound — 포트폴리오 웹사이트

정보통신공학 프로젝트(**Signal**)와 클라리넷 연주(**Sound**)로 나를 소개하는 개인 웹사이트입니다.
[Astro](https://astro.build)로 만든 정적 사이트라서, **Markdown 파일 하나를 추가하면 새 게시물이 생깁니다.**

## 실행하기

```powershell
npm install      # 처음 한 번
npm run dev      # http://localhost:4321 에서 미리보기
npm run build    # dist/ 폴더에 배포용 파일 생성
```

## 폴더 구조

```
src/
├─ data/site.ts            ← 이름, 소개글, 연락처, 타임라인, 기술 스택 (가장 먼저 고칠 곳!)
├─ content/
│  ├─ projects/*.md        ← 전공 프로젝트 (파일 1개 = 프로젝트 1개)
│  └─ music/*.md           ← 클라리넷 연주 (파일 1개 = 연주 1개)
├─ pages/                  ← 페이지 (홈, About, Projects, Music)
├─ components/             ← 카드, 플레이스홀더 그림
├─ layouts/Base.astro      ← 헤더·푸터 공통 레이아웃
└─ styles/global.css       ← 색상·폰트 (맨 위 :root 의 변수만 바꿔도 분위기가 바뀜)
public/
├─ images/                 ← 사진 (프로필, 프로젝트 커버 등)
├─ audio/                  ← mp3 음원
└─ files/                  ← 보고서 PDF 등 (필요하면 폴더 생성)
```

---

## ✍️ 새 프로젝트 올리기

`src/content/projects/` 에 `영문-파일이름.md` 를 만듭니다. 파일 이름이 주소가 됩니다 → `/projects/영문-파일이름`

```markdown
---
title: 프로젝트 제목
summary: 카드에 보일 한두 문장 요약
period:
  start: 2026-09-01
  end: 2026-12-20          # 생략하면 "진행 중"
tags: [네트워크, 임베디드]   # 목록 페이지 필터에 쓰임
stack: [C, Python, STM32]
role: 맡은 역할              # 선택
team: 3인 팀                 # 선택
cover: /images/projects/my-project.jpg   # 선택 (public/ 기준 경로). 없으면 자동 그림
github: https://github.com/...           # 선택
demo: https://...                        # 선택
report: /files/report.pdf                # 선택
featured: true               # 홈 화면에 보이기
draft: false                 # true 면 사이트에 안 보임 (작성 중일 때)
---

## 문제 정의
## 해결 방법
## 결과와 배운 점
```

본문에 이미지 넣기: `![설명](/images/projects/diagram.png)`

## 🎵 새 연주 올리기

1. 연주 영상을 **YouTube**에 올립니다. 공개 범위는 "일부 공개"여도 됩니다.
2. 영상 주소 `https://www.youtube.com/watch?v=AbCdEf12345` 에서 `v=` 뒤의 `AbCdEf12345` 를 복사합니다.
3. `src/content/music/` 에 파일을 만듭니다.

```markdown
---
title: 곡 제목
composer: 작곡가
date: 2026-11-20
venue: 연주 장소 — 공연 이름        # 선택
ensemble: 솔로                      # 솔로 | 실내악 | 오케스트라 | 밴드 | 기타
role: 1st Clarinet                  # 선택
youtubeId: AbCdEf12345              # 선택. 넣으면 영상과 썸네일이 자동으로 표시됨
audio: /audio/my-recording.mp3      # 선택. 영상 대신 음원만 있을 때
cover: /images/music/stage.jpg      # 선택
featured: true
---

이 곡을 고른 이유, 준비 과정, 연주 후 느낀 점을 자유롭게 적어 주세요.
```

> 프로젝트 샘플 2개(`smart-farm-iot`, `ofdm-simulator`)는 예시입니다. 내 프로젝트를 올린 뒤 지워주세요.

## ✅ 처음에 꼭 고칠 것

- [ ] `src/data/site.ts`: 이름, 소개글, 학교, 이메일, GitHub/YouTube 링크, 타임라인, 기술
- [ ] `src/pages/about.astro`: 본문 소개 문단, "제가 일하는 방식" 3가지
- [ ] `src/pages/index.astro`: 맨 아래 인용 문구
- [ ] 프로필 사진: `public/images/profile.jpg` 를 넣고 `about.astro` 의 주석 해제
- [ ] 샘플 게시물을 내 프로젝트/연주로 교체

---

## 🚀 배포 (GitHub Pages, 무료)

`.github/workflows/deploy.yml` 이 준비되어 있어서, GitHub에 올리면 자동으로 배포됩니다.

1. GitHub에서 새 저장소를 만듭니다.
   - 저장소 이름을 `<내아이디>.github.io` 로 하면 주소가 `https://<내아이디>.github.io` 가 됩니다. **(추천)**
   - 다른 이름(예: `portfolio`)이면 주소가 `https://<내아이디>.github.io/portfolio` 가 됩니다.
2. `astro.config.mjs` 의 주석을 풀고 주소를 적습니다.
   ```js
   site: 'https://<내아이디>.github.io',
   // 저장소 이름이 <내아이디>.github.io 가 아닐 때만:
   base: '/portfolio',
   ```
3. 코드를 올립니다.
   ```powershell
   git init
   git add .
   git commit -m "first commit"
   git branch -M main
   git remote add origin https://github.com/<내아이디>/<저장소>.git
   git push -u origin main
   ```
4. 저장소의 **Settings → Pages → Source** 를 **GitHub Actions** 로 바꿉니다.
5. 이후에는 게시물을 추가하고 `git push` 만 하면 1~2분 뒤 사이트에 반영됩니다.

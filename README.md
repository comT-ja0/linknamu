# 🌳 링크나무 (linknamu)

내 모든 링크를 한 페이지에 모아 하나의 URL로 공유하고, 링크마다 클릭 수를 집계하는 서비스입니다.
요구사항은 [PRD.md](PRD.md), 화면 구성은 [wireframe.png](wireframe.png)를 참고하세요.

## 실행하기

```bash
npm install
npm run dev
```

브라우저에서 http://localhost:3000 을 엽니다.
MongoDB를 연결하지 않아도 **예시 링크**로 화면을 확인할 수 있습니다. (이때는 클릭 수가 저장되지 않습니다.)

## MongoDB Atlas 연결

1. `.env.example`을 복사해 `.env.local`을 만듭니다.
2. `MONGODB_URI`에 Atlas 연결 문자열을 넣습니다.
3. 링크 목록(`src/data/links.json`)을 DB에 넣습니다: `npm run seed`
4. `npm run dev`를 다시 실행합니다.

> `.env.local`은 `.gitignore`에 들어 있어 커밋되지 않습니다.

## 내 정보와 링크 바꾸기

- 이름·소개·사진: `src/data/profile.ts`
- 링크: `src/data/links.json` 을 고친 뒤 `npm run seed` (쌓인 클릭 수는 유지)
- 클릭 수 확인: `/stats` 페이지 (또는 Atlas의 `links` 컬렉션 `clicks` 값)

## 폴더 구조

```
src/
  app/
    page.tsx                       메인 페이지
    api/links/route.ts             GET  /api/links
    api/links/[id]/click/route.ts  POST /api/links/[id]/click
  components/                      ProfileHeader, LinkList, LinkCard, Footer
  data/                            프로필, 예시 링크
  lib/                             MongoDB 연결, 링크 조회
  types/                           타입 정의
scripts/seed.mjs                   예시 링크 넣기
```

## 배포 (Vercel)

저장소를 Vercel에 연결하고, Project Settings → Environment Variables 에 `MONGODB_URI`, `MONGODB_DB`를 추가합니다.

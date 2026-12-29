# zipmon-client

집몬 FE 레포예요. 구조는 [docs/architecture.md](docs/architecture.md), 코드 규칙은 [docs/conventions.md](docs/conventions.md)에 있어요. 커밋과 브랜치·PR 규칙은 `zipmon-docs`의 [commit.md](https://github.com/Central-MakeUs/zipmon-docs/blob/develop/conventions/commit.md)와 [pr.md](https://github.com/Central-MakeUs/zipmon-docs/blob/develop/conventions/pr.md)를 따라요. 작업별 이유와 결정은 [docs/dev-log/](docs/dev-log/)에 남겨요.

## 시작하기

Node.js 22.18 이상과 pnpm이 필요해요.

```bash
pnpm install
cp apps/web/.env.example apps/web/.env.local
cp apps/native/.env.example apps/native/.env.local
pnpm web      # http://localhost:3000
pnpm native   # 다른 터미널에서. web이 켜져 있어야 해요
```

휴대폰의 Expo Go로 볼 때는 `apps/native/.env.local`의 `localhost`를 컴퓨터 IP로 바꿔요.

안드로이드 에뮬레이터는 `localhost` 그대로 두고, 에뮬레이터가 완전히 켜진 뒤 아래를 실행해요. 에뮬레이터를 다시 켜면 이것도 다시 해요. (Mac 기준 경로)

```bash
~/Library/Android/sdk/platform-tools/adb reverse tcp:3000 tcp:3000
```

## 명령어

| 명령 | 하는 일 |
|---|---|
| `pnpm lint` | 코드 규칙과 계층 방향 검사 |
| `pnpm typecheck` | 타입 검사 |
| `pnpm test` | 테스트 |
| `pnpm format` | 코드 모양 정리 |
| `pnpm build` | web 빌드 |

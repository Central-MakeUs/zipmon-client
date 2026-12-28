# zipmon-client

집몬 FE 레포예요. 구조는 [docs/architecture.md](docs/architecture.md), 코드 규칙은 [docs/conventions.md](docs/conventions.md)에 있어요. 작업별 이유와 결정은 [docs/dev-log/](docs/dev-log/)에 남겨요.

## 시작하기

Node.js 22.18 이상과 pnpm이 필요해요.

```bash
pnpm install
cp apps/web/.env.example apps/web/.env.local
cp apps/native/.env.example apps/native/.env.local
pnpm web      # http://localhost:3000
pnpm native   # 다른 터미널에서. web이 켜져 있어야 해요
```

휴대폰의 Expo Go로 볼 때는 `apps/native/.env.local`의 `localhost`를 컴퓨터 IP로, 안드로이드 에뮬레이터는 `10.0.2.2`로 바꿔요.

## 명령어

| 명령 | 하는 일 |
|---|---|
| `pnpm lint` | 코드 규칙과 계층 방향 검사 |
| `pnpm typecheck` | 타입 검사 |
| `pnpm test` | 테스트 |
| `pnpm format` | 코드 모양 정리 |
| `pnpm build` | web 빌드 |

# zipmon-client

집몬 FE 모노레포. 한국어로 답한다.

- 코드를 쓰기 전에 `docs/architecture.md`와 `docs/conventions.md`를 읽는다.
- 기존 코드가 왜 이렇게 됐는지 궁금하면 `docs/dev-log/`에서 관련 기록을 찾는다.
- `apps/web`을 고칠 때는 `apps/web/AGENTS.md`, `apps/native`를 고칠 때는 `apps/native/AGENTS.md`를 먼저 읽는다.
- 기획, 디자인, API 약속, 커밋·PR 규칙은 `../zipmon-docs`에 있다. 없으면 추측하지 말고 알린다.
- 끝내기 전에 `pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm format:check`를 실행한다.

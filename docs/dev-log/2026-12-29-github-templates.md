# 이슈·PR 템플릿과 CI

- 날짜: 2026-12-29
- 작성자: 누렁이
- 브랜치: `feature/github-templates`

## 무엇을 했나요

- 이슈 템플릿(기능, 버그)과 PR 템플릿을 추가했어요.
- 모든 PR과 `main`, `develop` push에서 포맷, 린트, 타입, 테스트, 빌드를 검사하는 CI를 추가했어요.
- `README.md`에 `zipmon-docs`의 커밋, 브랜치·PR 규칙 링크를 추가했어요.

## 왜 이렇게 했나요

- **이슈 라벨은 `/issue` 스킬과 같은 `bug`, `enhancement`를 써요.** 웹에서 쓰든 스킬로 쓰든 같은 라벨이 붙어요.
- **CI는 이 저장소의 명령에 맞췄어요.** `package.json`에 있는 명령을 그대로 실행해요.
- **이슈와 PR 템플릿은 팀 형식을 따랐어요.** 이슈는 `zipmon-docs`의 `/issue` 스킬, PR은 `zipmon-docs/conventions/pr.md`의 항목을 그대로 썼어요. 웹에서 쓰든 스킬로 쓰든 모양이 같아요.
- **커밋·브랜치 규칙 문서는 따로 만들지 않았어요.** `zipmon-docs/conventions/`에 이미 있고, 같은 내용을 양쪽에 두면 서로 달라질 수 있어서 링크만 했어요.

## 알아 둘 점

- Node.js 22.18 미만에서는 `pnpm test`가 `ERR_UNKNOWN_FILE_EXTENSION` 오류로 실패해요. `.ts` 테스트를 바로 실행하지 못해서예요.
- CI가 GitHub에서 실제로 도는지는 아직 확인하지 않았어요.

# FE 코드 규칙

> **초안** · FE끼리 확인하고 확정해요. 팀 공통 규칙은 `zipmon-docs/conventions/`에 있고, 여기에는 FE만의 약속을 적어요.

## 공통

| 대상 | 방식 | 예 |
|---|---|---|
| 컴포넌트와 그 파일 | PascalCase | `MonsterCard.tsx` |
| 함수, 변수 | camelCase | `wakeMonster` |
| 훅 | `use`로 시작 | `useTimer` |
| 고정된 상수 | UPPER_SNAKE_CASE | `CELL_SIZE` |
| 이벤트 함수 | 받는 쪽 `on`, 처리하는 쪽 `handle` | `onSelect`, `handleSelect` |

- 파일 하나에 컴포넌트 하나만 두고, 파일 이름은 컴포넌트 이름과 같게 해요. (`page.tsx`처럼 이름이 정해진 파일은 예외)
- props 타입은 컴포넌트 파일 안에 두고 `MonsterCardProps`처럼 이름 지어요.
- `any`는 쓰지 않아요. 타입을 모르면 `unknown`으로 받고 확인한 뒤 써요.
- 색과 간격은 직접 쓰지 않고 `zipmon-docs/designsystem.md`의 값을 이름으로 가져와요.

## web

- `page.tsx`, `layout.tsx`에는 `'use client'`를 붙이지 않고, 필요한 부분만 컴포넌트로 분리해요.
- 같은 feature 안에서는 상대 경로, `shared`를 가져올 때는 `@/`를 써요.
- 버튼은 `<button>`, 이동은 `<a>`(또는 링크 컴포넌트)를 쓰고, 아이콘만 있는 버튼에는 `aria-label`을 붙여요.
- 데이터를 불러오는 화면은 로딩, 빈 상태, 오류를 함께 만들어요.
- 변경 요청 중에는 버튼을 막아 중복 요청을 피하고, 실패하면 사용자에게 알려요.
- 목데이터는 `features/기능이름/mocks/`에 두고 `// TODO(mock)`을 달아요.
- React Compiler가 켜져 있어서 `useMemo`, `useCallback`은 꼭 필요할 때만 써요.

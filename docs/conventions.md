# FE 코드 규칙

> **초안** · FE끼리 확인하고 확정해요. 팀 공통 규칙은 `zipmon-docs/conventions/`에 있고, 여기에는 FE만의 약속을 적어요.


| 대상 | 방식 | 예 |
|---|---|---|
| 컴포넌트와 그 파일 | PascalCase | `MonsterCard.tsx` |
| 함수, 변수 | camelCase | `wakeMonster` |
| 훅 | `use`로 시작 | `useTimer` |
| 고정된 상수 | UPPER_SNAKE_CASE | `CELL_SIZE` |
| 이벤트 함수 | 받는 쪽 `on`, 처리하는 쪽 `handle` | `onSelect`, `handleSelect` |

- `any`는 쓰지 않아요. 타입을 모르면 `unknown`으로 받고 확인한 뒤 써요.
- 색과 간격은 직접 쓰지 않고 `zipmon-docs/designsystem.md`의 값을 이름으로 가져와요.
- 버튼은 `<button>`, 이동은 `<a>`(또는 링크 컴포넌트)를 쓰고, 아이콘만 있는 버튼에는 `aria-label`을 붙여요.
- 데이터를 불러오는 화면은 로딩, 빈 상태, 오류를 함께 만들어요.

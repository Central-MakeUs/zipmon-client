# FE 구조

> **초안** · FE끼리 확인하고 확정해요.

pnpm workspace로 묶은 모노레포예요.

| 폴더 | 역할 | 기술 |
|---|---|---|
| `apps/web` | 모든 화면 | Next.js, TypeScript, Tailwind CSS, Zustand, TanStack Query |
| `apps/native` | web을 띄우는 앱. 푸시 알림 같은 기기 기능만 담당 | Expo, react-native-webview |

web과 native가 함께 쓰는 코드가 생기면 그때 `packages/`를 만들어요.

## web의 3계층

```
apps/web/src/
├── app/        주소(라우트), 레이아웃, Provider. 화면을 조립만 해요
├── features/   기능별 폴더. 예: features/monster/
└── shared/     어느 기능에도 속하지 않는 공통 코드. 예: shared/api/, shared/layout/, shared/ui/
```

가져오기는 **app → features → shared** 한 방향만 돼요. feature끼리도 서로 가져오지 않아요. 어기면 `pnpm lint`에서 오류가 나요.
feature 두 개를 함께 써야 하면 `app`에서 조립하고, 같이 쓰는 코드는 `shared`로 옮겨요.

어디에 둘지 헷갈리면 위에서부터 물어봐요.

1. 주소가 있는 페이지이거나, 여러 기능을 한 화면에 모으는 코드인가요? → `app/`
2. 몬스터, 방, 타이머처럼 집몬의 특정 기능에 관한 코드인가요? → `features/기능이름/`
3. 어떤 기능인지 몰라도 되는 코드인가요? → `shared/`

| 예 | 위치 |
|---|---|
| 화면 폭과 배경을 잡는 틀, 헤더, 하단 탭 | `shared/layout/` |
| 버튼, 입력창, 모달 | `shared/ui/` |
| 몬스터 카드, 몬스터 목록 | `features/monster/components/` |
| 홈 화면, 전체 레이아웃(`layout.tsx`) | `app/` |

`app/`의 `layout.tsx`, `page.tsx`는 Next.js가 정한 파일 이름이라 옮길 수 없어요. 그 안에서 `shared/layout/`의 컴포넌트를 가져다 써요.

feature 안은 필요한 것만 만들어요.

```
features/monster/
├── components/   화면 조각
├── mocks/        API가 나오기 전에 쓰는 목데이터
├── api.ts        서버 요청과 TanStack Query 훅
└── store.ts      Zustand 스토어
```

## 상태는 어디에 두나요

| 상태 | 위치 |
|---|---|
| 서버에서 온 데이터 | TanStack Query. Zustand에 복사하지 않아요 |
| 여러 컴포넌트가 함께 쓰는 화면 상태 | Zustand |
| 컴포넌트 하나에서만 쓰는 상태 | `useState` |

### 화면 상태: Zustand

스토어는 쓰는 기능 폴더 안에 `store.ts`로 만들어요. 여러 기능이 함께 쓰는 것만 `shared/stores/`에 둬요.
Redux의 slice 하나가 스토어 하나라고 보면 돼요. 스토어를 합치거나 Provider로 감쌀 필요는 없어요.

```ts
// features/room/store.ts
import { create } from 'zustand';

type Room = 'living' | 'kitchen' | 'bath';

type RoomStore = {
  room: Room;
  setRoom: (room: Room) => void;
};

export const useRoomStore = create<RoomStore>()((set) => ({
  room: 'living',
  setRoom: (room) => set({ room }),
}));
```

```tsx
// features/room/components/RoomName.tsx
'use client';

import { useRoomStore } from '../store';

export function RoomName() {
  const room = useRoomStore((s) => s.room);
  const setRoom = useRoomStore((s) => s.setRoom);

  return <button onClick={() => setRoom('bath')}>{room}</button>;
}
```

- 스토어 이름은 `use기능이름Store`로 지어요.
- 값은 `useRoomStore((s) => s.room)`처럼 필요한 것만 하나씩 꺼내요. `useRoomStore()`로 통째로 꺼내면 다른 값이 바뀌어도 다시 그려져요.
- 상태를 바꾸는 함수는 스토어 안에 함께 둬요.
- 서버 데이터와 `loading`, `error`는 넣지 않아요. TanStack Query가 관리해요.

### 서버 데이터: TanStack Query

요청과 훅은 기능 폴더의 `api.ts`에 모으고, 컴포넌트에서는 훅만 불러요. 주소는 예시예요.

```ts
// features/monster/api.ts
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { api } from '@/shared/api/client';

type Monster = { id: number; name: string; isAsleep: boolean };

const monstersKey = ['monsters'];

// 조회
export function useMonsters() {
  return useQuery({
    queryKey: monstersKey,
    queryFn: () => api<Monster[]>('/monsters'),
  });
}

// 추가, 수정, 삭제
export function useSleepMonster() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => api<Monster>(`/monsters/${id}/sleep`, { method: 'POST' }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: monstersKey }),
  });
}
```

- 조회는 `useQuery`, 바꾸는 요청은 `useMutation`을 써요.
- 받은 데이터는 1분 동안 다시 요청하지 않고 그대로 써요. (`app/providers.tsx`의 `staleTime`) 그래서 바꾼 뒤에는 꼭 `invalidateQueries`로 관련 목록을 다시 받아요.
- 화면에서는 `isPending`, `error`, 빈 목록을 모두 처리해요.

서버 요청은 `shared/api/client.ts`의 `api()`를 써요. 실패하면 `status`와 `code`가 담긴 `ApiError`가 나와요.

# 1차 보일러플레이트

- 날짜: 2026-12-28
- 작성자: 벨로
- 브랜치: `feature/boilerplate`

## 무엇을 했나요

- web(Next.js)과 native(Expo)를 pnpm 모노레포로 묶었어요.
- web을 `app`, `features`, `shared` 3계층으로 나누고, 방향을 어기면 린트 오류가 나게 했어요.
- TanStack Query를 연결하고 서버 요청 함수 `api()`를 만들었어요. Zustand는 설치만 했어요.
- Prettier와 ESLint를 web과 native에 맞추고, VS Code에서 저장하면 자동으로 정리되게 했어요.
- 구조와 상태 관리 규칙을 `docs/architecture.md`에 예시와 함께 적었어요.
- 402px 폭과 배경 그라디언트를 잡는 화면 틀 `AppFrame`을 만들고, 가운데에 "집몬"만 넣었어요.

## 왜 이렇게 했나요

- **native는 웹뷰로 했어요.** 화면을 한 번만 만들고, 테스트 레포의 three.js 3D 방도 그대로 쓸 수 있어요. native 화면을 따로 만들면 화면 작업이 두 배가 되고 3D 방도 다시 만들어야 해서 고르지 않았어요.
- **pnpm을 써요.** 모노레포에서 앱별로 패키지를 관리하기 편해요. 나중에 바꿀 수 있어요.
- **402px은 넓은 화면에만 적용했어요.** 휴대폰마다 폭이 달라서, 항상 고정하면 큰 기종에서 양옆이 비어요.
- **서버 데이터는 TanStack Query, 화면 상태는 Zustand로 나눴어요.** 서버 데이터의 로딩과 오류를 스토어에서 직접 관리하지 않으려고요.
- **스토어는 기능 폴더 안에 둬요.** 한곳에 `stores/`로 모으지 않고 기능별 구조에 맞췄어요. 여러 기능이 함께 쓰는 것만 `shared/stores/`에 둬요.
- **화면 틀은 `shared/layout/`에 뒀어요.** 특정 기능과 상관없는 뼈대라서 `app/layout.tsx`에 직접 쓰지 않고 컴포넌트로 뺐어요. 헤더나 하단 탭도 여기에 둬요.
- **`packages/`는 만들지 않았어요.** web과 native가 함께 쓰는 코드가 아직 없어요.

## 알아 둘 점

- 어떤 코드를 어느 계층에 둘지는 `docs/architecture.md`에 표로 적었어요. 아직 초안이라 FE끼리 맞춰야 해요.
- 배경색은 임시값이고, API 주소 `http://localhost:8080`도 BE와 정한 값이 아니에요.
- iOS 시뮬레이터에서 web 화면과 연결 실패 화면이 뜨는 것까지 봤어요. 그 뒤에 바꾼 native 상단 배경색, 안드로이드, 실제 휴대폰은 아직 확인하지 않았어요.
- native에서 `useRef<WebView>`로 쓰면 타입 오류가 나요. `useRef<WebView<object>>`로 써야 해요.
- 설치할 때 ESLint 10 관련 경고가 나와요. Next.js 기본 설정의 일부 플러그인이 아직 공식 지원하지 않아서이고, 검사는 동작해요.
- native는 ESLint 9를 써요. Expo 설정이 ESLint 10에서 오류로 멈춰서 web(10)과 버전이 달라요.

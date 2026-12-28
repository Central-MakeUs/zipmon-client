import type { ReactNode } from 'react';

// 휴대폰에서는 화면을 꽉 채우고, 넓은 화면에서만 디자인 폭으로 가운데에 둔다.
export function AppFrame({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto flex w-full flex-1 flex-col bg-linear-to-b from-bg-top via-bg-middle to-bg-bottom sm:max-w-app">
      {children}
    </div>
  );
}

import type { Metadata } from 'next';
import { AppFrame } from '@/shared/layout/AppFrame';
import { Providers } from './providers';
import './globals.css';

export const metadata: Metadata = {
  title: '집몬',
  description: '집안일을 몬스터로 보여 주는 앱',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="ko" className="h-full antialiased">
      <body className="flex min-h-full flex-col bg-neutral-100">
        <Providers>
          <AppFrame>{children}</AppFrame>
        </Providers>
      </body>
    </html>
  );
}

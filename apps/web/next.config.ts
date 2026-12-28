import type { NextConfig } from 'next';
import { networkInterfaces } from 'node:os';

const lanAddresses = Object.values(networkInterfaces()).flatMap(
  (list) => list?.map((i) => i.address) ?? [],
);

const nextConfig: NextConfig = {
  // 휴대폰과 안드로이드 에뮬레이터의 웹뷰에서 개발 서버에 접속할 때 필요하다.
  allowedDevOrigins: [...lanAddresses, '10.0.2.2'],
  reactCompiler: true,
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      '*.css': {
        loaders: ['@tailwindcss/turbopack'],
        as: '*.css',
      },
    },
  },
};

export default nextConfig;

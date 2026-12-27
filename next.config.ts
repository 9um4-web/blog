import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Docker 배포용 최소 런타임 출력
  output: "standalone",
  // 응답 헤더에 X-Powered-By: Next.js 를 싣지 않는다 (사용 스택 노출 방지)
  poweredByHeader: false,
  experimental: {
    serverActions: {
      allowedOrigins: ["10.2.0.2", "localhost:3000"],
    },
  },
};

export default nextConfig;

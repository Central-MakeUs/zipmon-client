export class ApiError extends Error {
  status: number;
  code: string;

  constructor(status: number, code: string, message: string) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.code = code;
  }
}

// 오류 형식 { code, message }는 zipmon-docs/conventions/code.md의 API 약속을 따른다.
export async function api<T>(path: string, init?: RequestInit): Promise<T> {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL;
  if (!baseUrl)
    throw new Error("NEXT_PUBLIC_API_URL이 없습니다. .env.example을 .env.local로 복사하세요.");

  const headers = new Headers(init?.headers);
  if (typeof init?.body === "string" && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }

  const response = await fetch(baseUrl + path, { ...init, headers });
  if (!response.ok) {
    // 서버 앞단의 오류 페이지처럼 JSON이 아닌 응답도 온다.
    const body = await response.json().catch(() => null);
    throw new ApiError(
      response.status,
      body?.code ?? "UNKNOWN",
      body?.message ?? "요청을 처리하지 못했어요",
    );
  }
  if (response.status === 204) return undefined as T;
  return response.json();
}

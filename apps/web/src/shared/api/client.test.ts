import assert from 'node:assert/strict';
import { afterEach, mock, test } from 'node:test';
import { api, ApiError } from './client.ts';

process.env.NEXT_PUBLIC_API_URL = 'http://api.test';
afterEach(() => mock.restoreAll());

const respond = (body: string | null, status: number) =>
  mock.method(globalThis, 'fetch', async () => new Response(body, { status }));

test('성공하면 JSON을 돌려주고 JSON 본문에 Content-Type을 붙인다', async () => {
  const fetchMock = respond('{"id":1}', 201);
  assert.deepEqual(await api('/monsters', { method: 'POST', body: '{}' }), { id: 1 });
  const [url, init] = fetchMock.mock.calls[0].arguments as unknown as [string, RequestInit];
  assert.equal(url, 'http://api.test/monsters');
  assert.equal(new Headers(init.headers).get('Content-Type'), 'application/json');
});

test('204는 본문 없이 끝난다', async () => {
  respond(null, 204);
  assert.equal(await api('/monsters/1'), undefined);
});

test('약속한 오류 형식을 ApiError로 바꾼다', async () => {
  respond('{"code":"MONSTER_NOT_FOUND","message":"없어요"}', 404);
  await assert.rejects(
    api('/monsters/1'),
    (e) =>
      e instanceof ApiError &&
      e.status === 404 &&
      e.code === 'MONSTER_NOT_FOUND' &&
      e.message === '없어요',
  );
});

test('JSON이 아닌 오류도 ApiError로 바꾼다', async () => {
  respond('<html>', 502);
  await assert.rejects(
    api('/monsters'),
    (e) => e instanceof ApiError && e.status === 502 && e.code === 'UNKNOWN',
  );
});

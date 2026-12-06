const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');

// Set (empty) before the server loads, so a local .env key is never used and no request leaves the machine.
process.env.OPENROUTER_API_KEY = '';
const app = require('../server');

let server;
let base;

before(async () => {
  server = app.listen(0);
  await new Promise((resolve) => server.once('listening', resolve));
  base = `http://127.0.0.1:${server.address().port}`;
});

after(() => server.close());

test('serves the landing page', async () => {
  const res = await fetch(`${base}/`);
  assert.equal(res.status, 200);
  assert.match(res.headers.get('content-type'), /text\/html/);
});

for (const page of ['rooms.html', 'room-view.html', 'scanner.html', 'about.html']) {
  test(`serves ${page}`, async () => {
    const res = await fetch(`${base}/${page}`);
    assert.equal(res.status, 200);
  });
}

test('/api/analyze rejects a request with no image', async () => {
  const res = await fetch(`${base}/api/analyze`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({}),
  });
  assert.equal(res.status, 400);
});

test('/api/analyze reports a configuration error when no API key is set', async () => {
  const res = await fetch(`${base}/api/analyze`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ base64DataUrl: 'data:image/png;base64,AAAA' }),
  });
  assert.equal(res.status, 500);
});

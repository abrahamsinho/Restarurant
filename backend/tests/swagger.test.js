import test from 'node:test';
import assert from 'node:assert/strict';
import app from '../src/app.js';
import { cerrarPool } from '../src/config/database.js';

test('documentación y validación sin MySQL', async () => {
  const server = app.listen(0);
  await new Promise(resolve => server.once('listening', resolve));
  const base = `http://127.0.0.1:${server.address().port}`;
  try {
    const spec = await (await fetch(base+'/api-docs.json')).json();
    assert.equal(spec.openapi, '3.0.3');
    for (const path of ['/','/salud','/productos','/productos/{id}']) assert.ok(spec.paths[path]);
    assert.ok(spec.components.schemas.ProductoDetalle);
    const docs = await fetch(base+'/api-docs/');
    assert.equal(docs.status, 200);
    const invalid = await fetch(base+'/api/v1/productos/abc');
    assert.equal(invalid.status, 400);
    assert.equal((await invalid.json()).success, false);
    const health = await fetch(base+'/api/v1/salud');
    assert.ok([200,503].includes(health.status));
    assert.equal((await health.json()).success, health.status === 200);
  } finally {
    await new Promise(resolve => server.close(resolve));
    await cerrarPool();
  }
});

'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { loadGameSnapshot } = require('../adapter/load-game-snapshot');

test('2.20 saves use version 49 and preserve the existing localStorage key', () => {
  const g=loadGameSnapshot();
  g.save(false);
  const raw=g.localStorage.getItem('dragonfall-save-v24');
  assert.ok(raw);
  const data=JSON.parse(raw);
  assert.equal(data.version,49);
  assert.equal(data.releaseVersion,'2.20');
});

test('2.18 version 47 save remains readable after the 2.20 version bump', () => {
  const g=loadGameSnapshot();
  g.save(false);
  const data=JSON.parse(g.localStorage.getItem('dragonfall-save-v24'));
  data.version=47; data.releaseVersion='2.18';
  data.player.level=27;
  g.localStorage.setItem('dragonfall-save-v24',JSON.stringify(data));
  assert.equal(g.restore(),true);
  assert.equal(g.player.level,27);
});

test('2.19 version 48 save remains readable after the 2.20 version bump', () => {
  const g=loadGameSnapshot();
  g.save(false);
  const data=JSON.parse(g.localStorage.getItem('dragonfall-save-v24'));
  data.version=48; data.releaseVersion='2.19';
  data.player.level=31;
  g.localStorage.setItem('dragonfall-save-v24',JSON.stringify(data));
  assert.equal(g.restore(),true);
  assert.equal(g.player.level,31);
});

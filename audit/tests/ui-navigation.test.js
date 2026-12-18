'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '../..');
const game = fs.readFileSync(path.join(root, 'game.js'), 'utf8');

test('all seven class skill-tree tabs use robust delegated closest() handling', () => {
  assert.ok(game.includes("closest?.('[data-amazon-tree],[data-assassin-tree],[data-barbarian-tree],[data-necromancer-tree],[data-druid-tree],[data-sorceress-tree],[data-paladin-tree]')"));
  for (const key of ['amazonTree','assassinTree','barbarianTree','necromancerTree','druidTree','sorceressTree','paladinTree']) {
    assert.ok(game.includes(`d.${key}!==undefined`), `missing delegated handler for ${key}`);
  }
});

test('waypoint chapters always render their named act town before outdoor waypoints', () => {
  assert.ok(game.includes('const townId=`a${ch+1}-01`'), 'town entry should be generated per act');
  assert.ok(game.includes('town.name'), 'the visible town label must come from the act area catalog');
  assert.ok(game.includes('尚未抵达该幕城镇'), 'unreached act towns must be shown as locked, not omitted');
  assert.ok(game.includes("!a.id.endsWith('-01')"), 'town rows must not duplicate in the outdoor waypoint list');
});

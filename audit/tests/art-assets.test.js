'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '../..');
const game = fs.readFileSync(path.join(root, 'game.js'), 'utf8');
const sw = fs.readFileSync(path.join(root, 'sw.js'), 'utf8');
const exists = p => fs.existsSync(path.join(root, p));

test('all seven playable classes have independent 2D character art', () => {
  for (const id of ['amazon','assassin','barbarian','necromancer','paladin','sorceress','druid']) {
    assert.ok(exists(`assets/characters/${id}.svg`), `missing character art ${id}`);
    assert.ok(game.includes("characters/${player.classId||'barbarian'}.svg"));
  }
});

test('all 39 ordinary monster IDs have dedicated illustrated sprites', () => {
  const palette = game.slice(game.indexOf('const monsterPalette='), game.indexOf('function monsterShape'));
  const ids = [...palette.matchAll(/(?:^|,)([a-z_]+):\[/g)].map(m => m[1]);
  ids.push('fallen');
  assert.equal(new Set(ids).size, 39);
  for (const id of ids) assert.ok(exists(`assets/monsters/${id}.svg`), `missing monster art ${id}`);
  assert.ok(game.includes('load(`monsters/${id}.svg`)'));
});

test('item art covers weapon families, armor slots, consumables, runes and gems', () => {
  const keys = ['sword','axe','mace','dagger','throwing','bow','crossbow','spear','polearm','javelin','staff','wand','claw','scepter','helm','armor','shield','gloves','boots','belt','ring','amulet','potion-hp','potion-mana','scroll','charm','key','organ','soulstone','gold','quest'];
  for (const key of keys) assert.ok(exists(`assets/items/${key}.svg`), `missing item icon ${key}`);
  for (let i=0;i<33;i++) assert.ok(exists(`assets/items/rune-${String(i).padStart(2,'0')}.svg`), `missing rune icon ${i}`);
  for (const color of ['diamond','ruby','sapphire','topaz','emerald','amethyst','skull']) assert.ok(exists(`assets/items/gem-${color}.svg`), `missing gem icon ${color}`);
  assert.ok(game.includes('items/${itemArtKey(it)}.svg'));
});

test('eight biome tiles and environment props are available to map rendering', () => {
  for (const biome of ['camp','desert','forest','grave','lava','snow','swamp','temple']) assert.ok(exists(`assets/ground/${biome}.png`), `missing biome ${biome}`);
  for (const prop of ['pine','dead_tree','boulder','tombstone','pillar','statue','cactus','palm','urn','altar','brazier','tent','wagon','crystal','mushroom','bone_pile','reeds']) assert.ok(exists(`assets/environment/${prop}.svg`), `missing environment prop ${prop}`);
  assert.ok(game.includes('drawAtmosphere()'));
  assert.ok(game.includes('createRadialGradient'));
});

test('PWA offline cache includes the new art library and art-led UI rendering', () => {
  for (const p of ['assets/characters/barbarian.svg','assets/monsters/skeleton.svg','assets/items/sword.svg','assets/environment/pine.svg','assets/ground/forest.png']) assert.ok(sw.includes(p), `service worker cache missing ${p}`);
  assert.ok(game.includes('drawImage(creatureArt'));
  assert.ok(game.includes("<img class=\"item-art\""));
  assert.ok(game.includes("version:55,releaseVersion:'2.26'"));
});

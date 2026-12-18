'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const {loadGameSnapshot}=require('../adapter/load-game-snapshot');
const root=path.resolve(__dirname,'../..');
const game=fs.readFileSync(path.join(root,'game.js'),'utf8');
const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
const css=fs.readFileSync(path.join(root,'style.css'),'utf8');

test('2.22 menu has 9 functions arranged as 4 + 5 in two compact rows',()=>{
 const menu=html.match(/<div id="menu">([\s\S]*?)<\/div>/)?.[1]||'';
 assert.equal((menu.match(/<button/g)||[]).length,9);
 assert.match(css,/#menu\{[^}]*grid-template-columns:repeat\(20,minmax\(0,1fr\)\)/);
 assert.match(css,/#menu button\{grid-column:span 5/);
 assert.match(css,/#menu button:nth-child\(n\+5\)\{grid-column:span 4\}/);
});

test('summons carry HP, life, spawn order and taunt state; UI exposes current HP and remaining time',()=>{
 assert.match(game,/spawnOrder:\+\+summonSerial,createdAt:time,taunt:true/);
 assert.match(game,/maxLife:life/);
 assert.match(game,/召唤物 \/ 持续效果/);
 assert.match(game,/HP · \$\{left\}/);
 assert.match(game,/function nearestSummonTauntTarget\(enemy\).*filter\(m=>m\.taunt!==false&&m\.hp>0&&m\.life>0\)/);
});

test('Necromancer Raise Skeleton summons one per cast and replaces the oldest at its level cap',()=>{
 const g=loadGameSnapshot();
 g.player.classId='necromancer';g.player.mana=9999;
 const id=g.NECROMANCER_SKILLS.find(x=>x.name==='Raise Skeleton').id;
 g.necromancerSkillRanks[id]=2;g.necromancerSkillBar[0]=id;
 g.castNecromancerSkill(0);g.skillCD[0]=0;g.castNecromancerSkill(0);
 assert.equal(g.player.necroMinions.filter(m=>m.kind==='skeleton').length,2);
 const first=Math.min(...g.player.necroMinions.filter(m=>m.kind==='skeleton').map(m=>m.spawnOrder));
 g.skillCD[0]=0;g.castNecromancerSkill(0);
 const list=g.player.necroMinions.filter(m=>m.kind==='skeleton');
 assert.equal(list.length,2);assert.ok(list.every(m=>m.hp===m.maxHp));assert.ok(list.every(m=>m.spawnOrder>first));
});

test('Druid Spirit Wolves are summoned one at a time, capped by rank, and replace the oldest at cap',()=>{
 const g=loadGameSnapshot();g.player.classId='druid';g.player.mana=9999;
 const id=g.DRUID_SKILLS.find(x=>x.name==='Summon Spirit Wolf').id;
 g.druidSkillRanks[id]=3;g.druidSkillBar[0]=id;
 for(let i=0;i<4;i++){g.skillCD[0]=0;g.castDruidSkill(0)}
 const list=g.player.druidMinions.filter(m=>m.kind==='wolf');
 assert.equal(list.length,3);assert.ok(list.every(m=>m.hp===m.maxHp));
 assert.equal(new Set(list.map(m=>m.spawnOrder)).size,3);
});

test('Sorceress Hydra can maintain six entities; the seventh replaces the oldest at full HP and duration',()=>{
 const g=loadGameSnapshot();g.player.classId='sorceress';g.player.mana=9999;
 const id=g.SORCERESS_SKILLS.find(x=>x.name==='Hydra').id;
 g.sorceressSkillRanks[id]=1;g.sorceressSkillBar[0]=id;
 for(let i=0;i<7;i++){g.skillCD[0]=0;g.castSorceressSkill(0)}
 const list=g.player.companions.filter(m=>m.group==='Hydra');
 assert.equal(list.length,6);assert.ok(list.every(m=>m.hp===m.maxHp));assert.ok(list.every(m=>Math.abs(m.life-10.4)<1e-9));
});

test('persistent traps replace the oldest matching trap once the per-skill cap is reached',()=>{
 const g=loadGameSnapshot();
 for(let i=0;i<6;i++)g.addPersistentTrap({name:'Lightning Sentry',life:12,hp:0},5);
 const list=g.getSkillTraps().filter(t=>t.name==='Lightning Sentry');
 assert.equal(list.length,5);assert.equal(Math.min(...list.map(t=>t.spawnOrder)),2);
});

test('long-duration skills reset their expiration timers when recast',()=>{
 const g=loadGameSnapshot();g.player.classId='sorceress';g.player.mana=9999;
 const id=g.SORCERESS_SKILLS.find(x=>x.name==='Thunderstorm').id;
 g.sorceressSkillRanks[id]=3;g.sorceressSkillBar[0]=id;
 g.castSorceressSkill(0);const duration=g.player.thunderstormTimer;
 g.player.thunderstormTimer=0.5;g.skillCD[0]=0;g.castSorceressSkill(0);
 assert.equal(g.player.thunderstormTimer,duration);
});

test('Assassin Blade Shield has a visible duration and refreshes its timer on recast',()=>{
 const g=loadGameSnapshot();g.player.classId='assassin';g.player.mana=9999;
 const id=g.ASSASSIN_SKILLS.find(x=>x.name==='Blade Shield').id;
 g.assassinSkillRanks[id]=1;g.assassinSkillBar[0]=id;
 g.castTreeSkill(0);const duration=g.player.bladeShieldTimer;
 assert.equal(duration,20);g.player.bladeShieldTimer=0.5;g.skillCD[0]=0;g.castTreeSkill(0);
 assert.equal(g.player.bladeShieldTimer,duration);
});

test('Druid Hurricane is a timed persistent effect and recasting restarts its lifetime',()=>{
 const g=loadGameSnapshot();g.player.classId='druid';g.player.mana=9999;
 const id=g.DRUID_SKILLS.find(x=>x.name==='Hurricane').id;
 g.druidSkillRanks[id]=1;g.druidSkillBar[0]=id;
 g.castDruidSkill(0);const duration=g.player.hurricaneTimer;
 assert.ok(duration>0);g.player.hurricaneTimer=0.5;g.skillCD[0]=0;g.castDruidSkill(0);
 assert.equal(g.player.hurricaneTimer,duration);
});

test('summon skill panels show level-dependent caps and matching HP/duration data',()=>{
 const g=loadGameSnapshot();
 assert.match(g.necromancerStat('Raise Skeleton',4),/Skeletons: 4/);
 assert.match(g.necromancerStat('Raise Skeletal Mage',4),/Mages: 2/);
 assert.match(g.necromancerStat('Revive',4),/Revived Monsters: 2/);
 assert.match(g.druidStat('Summon Spirit Wolf',5),/Wolves: 5/);
 assert.match(g.druidStat('Summon Dire Wolf',5),/Dire Wolves: 3/);
 assert.match(g.druidStat('Summon Grizzly',20),/Grizzly: 1/);
 assert.match(g.sorceressStat('Hydra',2),/Max 6/);
 assert.match(g.setSkillStats('Valkyrie',2),/Max Valkyries: 1/);
 assert.match(g.setSkillStats('Decoy',2),/Decoys: 1/);
 assert.match(g.assassinStatWithSynergy('Shadow Warrior',2),/Shadows: 1/);
});

test('nearby normal enemies and elites are drawn to the nearest living summon; bosses retain their own aggro',()=>{
 const g=loadGameSnapshot();
 const near={name:'Skeleton',x:100,y:100,hp:80,maxHp:80,life:999999,taunt:true};
 const far={name:'Grizzly',x:350,y:100,hp:200,maxHp:200,life:999999,taunt:true};
 g.player.necroMinions=[far,near];
 assert.equal(g.nearestSummonTauntTarget({x:120,y:100,boss:false}),near);
 assert.equal(g.nearestSummonTauntTarget({x:120,y:100,boss:true}),null);
 near.hp=0;assert.equal(g.nearestSummonTauntTarget({x:120,y:100,boss:false}),far);
});

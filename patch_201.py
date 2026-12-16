from pathlib import Path
p=Path('/mnt/data/dragonfall201/Dragonfall_2.00/game.js')
s=p.read_text()
needle="const D2_BASE_CATALOG=["
idx=s.index(needle)
# Insert weapon schema helpers immediately before the catalog declaration.
insert=r'''// Dragonfall 2.01：武器底材统一数据接口。精确数值字段只在已录入原始底材表时填写，
// 不以推算值冒充 D2 原始数据；旧装备没有 weaponBase 时继续走旧逻辑。
const WEAPON_GROUPS={
 'Two-handed Maces/Hammers':['Maul','War Club','Ogre Maul','Great Maul','Martel de Fer','Thunder Maul'],
 'Two-handed Swords':['Two-handed Sword','Espandon','Legend Sword','Claymore','Dacian Falx','Highland Blade','Giant Sword','Tusk Sword','Balrog Blade','Bastard Sword','Gothic Sword','Champion Sword','Flamberge','Zweihander','Colossus Sword','Great Sword','Executioner Sword','Colossus Blade'],
 'Crossbows':['Light Crossbow','Arbalest','Pellet Bow','Crossbow','Siege Crossbow','Gorgon Crossbow','Heavy Crossbow','Ballista','Colossus Crossbow','Repeating Crossbow','Chu-Ko-Nu','Demon Crossbow'],
 'Staves':['Short Staff','Jo Staff','Walking Stick','Long Staff','Quarterstaff','Stalagmite','Gnarled Staff','Cedar Staff','Elder Staff','Battle Staff','Gothic Staff','Shillelagh','War Staff','Rune Staff','Archon Staff'],
 'Spears':['Spear','War Spear','Hyperion Spear','Trident','Fuscina','Stygian Pike','Brandistock','War Fork','Mancatcher','Spetum','Yari','Ghost Spear','Pike','Lance','War Pike'],
 'Throwing Weapons':['Throwing Knife','Battle Dart','Flying Knife','Balanced Knife','War Dart','Winged Knife','Throwing Axe','Francisca','Flying Axe','Balanced Axe','Hurlbat','Winged Axe'],
 'Daggers':['Dagger','Poignard','Bone Knife','Dirk','Rondel','Mithril Point','Kris','Cinquedeas','Fanged Knife','Blade','Stiletto','Legend Spike']
};
const WEAPON_GROUP_BY_EN=Object.fromEntries(Object.entries(WEAPON_GROUPS).flatMap(([g,names])=>names.map(n=>[n,g])));
const WEAPON_SLOT_GROUPS=new Set(['Axes','Maces/Hammers','Swords','Bows','Javelins','Polearms','Scepters','Wands','Two-handed Axes','Two-handed Maces/Hammers','Two-handed Swords','Crossbows','Staves','Spears','Throwing Weapons','Daggers']);
function weaponBaseRecord(row){if(!row||row.slot!=='weapon')return null;return {id:`weapon:${row.en}`,name:row.name,en:row.en,tier:row.tier,group:WEAPON_GROUP_BY_EN[row.en]||'Other Weapons',minDamage:null,maxDamage:null,minThrowDamage:null,maxThrowDamage:null,oneHandMin:null,oneHandMax:null,twoHandMin:null,twoHandMax:null,ethereal:null,durability:null,etherealDurability:null,requiredStrength:null,requiredDexterity:null,requiredLevel:null,qualityLevel:null,maxSockets:null,weaponSpeed:null,attackClass:null,meleeRange:null,damageStat:null,unique:null,set:null,dataStatus:'base-name-only'};}
function weaponBaseForTier(tier){const rows=D2_BASE_CATALOG.filter(x=>x.slot==='weapon'&&x.tier===tier);return rows[Math.floor(Math.random()*rows.length)]||null;}
function weaponBaseForEnglish(en){const row=D2_BASE_CATALOG.find(x=>x.slot==='weapon'&&x.en===en);return row?weaponBaseRecord(row):null;}
function weaponBaseDisplay(w){if(!w)return '';const group=w.group&&w.group!=='Other Weapons'?` · ${w.group}`:'';const dmg=Number.isFinite(w.minDamage)&&Number.isFinite(w.maxDamage)?` · 伤害 ${w.minDamage}-${w.maxDamage}`:'';const req=Number.isFinite(w.requiredLevel)?` · 需求等级 ${w.requiredLevel}`:'';return `武器底材：${w.name} (${w.en}) · ${w.tier}${group}${dmg}${req}${w.dataStatus==='base-name-only'?' · 完整原始数值待录入':''} · `;}
'''
s=s[:idx]+insert+s[idx:]
# Add rolled weapon base and fields to makeItem generation expression.
old="rolledBeltBase=b[0]==='belt'?beltBaseForTier(itemTier):null,rolledCircletBase=isCirclet?circletBaseForTier(itemTier):null;return {"
new="rolledBeltBase=b[0]==='belt'?beltBaseForTier(itemTier):null,rolledCircletBase=isCirclet?circletBaseForTier(itemTier):null,rolledWeaponBase=b[0]==='weapon'?weaponBaseForTier(itemTier):null;return {"
assert old in s
s=s.replace(old,new,1)
old="baseName:rolledCircletBase?rolledCircletBase.name:rolledHelmBase?rolledHelmBase.name:rolledArmorBase?rolledArmorBase.name:rolledGloveBase?rolledGloveBase.name:rolledBootBase?rolledBootBase.name:rolledBeltBase?rolledBeltBase.name:(()=>{"
new="baseName:rolledCircletBase?rolledCircletBase.name:rolledHelmBase?rolledHelmBase.name:rolledArmorBase?rolledArmorBase.name:rolledGloveBase?rolledGloveBase.name:rolledBootBase?rolledBootBase.name:rolledBeltBase?rolledBeltBase.name:rolledWeaponBase?rolledWeaponBase.name:(()=>{"
assert old in s
s=s.replace(old,new,1)
old="...(rolledBeltBase?{baseEnglishName:rolledBeltBase.en,beltBase:{...rolledBeltBase},baseDefense:rolledBeltBase.def[0]+Math.floor(Math.random()*(rolledBeltBase.def[1]-rolledBeltBase.def[0]+1)),requiredStrength:rolledBeltBase.str,requiredLevel:rolledBeltBase.req}:{}),rarity:r.id"
new="...(rolledBeltBase?{baseEnglishName:rolledBeltBase.en,beltBase:{...rolledBeltBase},baseDefense:rolledBeltBase.def[0]+Math.floor(Math.random()*(rolledBeltBase.def[1]-rolledBeltBase.def[0]+1)),requiredStrength:rolledBeltBase.str,requiredLevel:rolledBeltBase.req}:{}),...(rolledWeaponBase?{baseEnglishName:rolledWeaponBase.en,weaponBase:weaponBaseRecord(rolledWeaponBase)}:{}),rarity:r.id"
assert old in s
s=s.replace(old,new,1)
# Item stats includes weapon base descriptor.
old="return (it.baseName?`底材：${it.baseName} · `:'')+(it.helmBase?"
new="return (it.weaponBase?weaponBaseDisplay(it.weaponBase):(it.baseName?`底材：${it.baseName} · `:''))+(it.helmBase?"
assert old in s
s=s.replace(old,new,1)
# Strength/dex requirements support on weapons once actual base data is present. Existing strength requirement remains.
old="if(it.requiredStrength&&player.str<it.requiredStrength){toast(`需要力量 ${it.requiredStrength} 才能装备`);return}const allowed="
new="if(it.requiredStrength&&player.str<it.requiredStrength){toast(`需要力量 ${it.requiredStrength} 才能装备`);return}if(it.requiredDexterity&&player.dex<it.requiredDexterity){toast(`需要敏捷 ${it.requiredDexterity} 才能装备`);return}const allowed="
if old in s:s=s.replace(old,new,1)
# save format version marker only if obvious save call format. no structural bump, add build constant near top.
marker="'use strict';"
if marker in s:s=s.replace(marker,"'use strict';\nconst DRAGONFALL_BUILD='2.01';",1)
else:s="const DRAGONFALL_BUILD='2.01';\n"+s
p.write_text(s)

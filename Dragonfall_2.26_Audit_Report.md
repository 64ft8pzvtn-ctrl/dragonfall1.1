# Dragonfall 2.26 — 美术升级审计报告

## 基础版本

- 基于：Dragonfall 2.25 完整项目
- 发布版本：2.26
- 存档版本：55
- 本机存档键：继续使用 `dragonfall-save-v24`
- 2.25 的 version 54 存档及此前 47–53 版本存档均通过读取兼容测试。

## 美术升级范围

### Items

- 背包、仓库和地面掉落均显示物品图标。
- 覆盖 16 个武器底材分组：Axes、Maces/Hammers、Swords、Bows、Javelins、Polearms、Scepters、Wands、Two-handed Axes、Two-handed Maces/Hammers、Two-handed Swords、Crossbows、Staves、Spears、Throwing Weapons、Daggers。
- 为武器/护甲/盾牌/头盔/手套/靴子/腰带/戒指/护符、药剂、卷轴、金币、任务物品等提供独立图标。
- 33 个符文各有独立符文图案；7 类宝石使用颜色区分图标。

### Monsters

- 39 个普通怪物 ID 均有独立 SVG 角色资源；精英仍保留精英光环和体型差异，章节首领保留原有独立首领骨架与阶段效果。
- 怪物移动、攻击、施法、受击状态继续由游戏动画状态驱动。

### Characters

- 七个可玩职业各自使用独立角色图：Amazon、Assassin、Barbarian、Necromancer、Paladin、Sorceress、Druid。
- NPC 按身份区分铁匠、商人、守卫、佣兵、治疗者、任务人物等角色图。
- 死灵召唤物、德鲁伊召唤物、女武神与影子等随从改为调用相应角色/怪物资源；Hydra 仍保持固定炮台表现。

### Skills

- 加强 beam、ice、dash、weaponTrail、fan、shockwave、slash、nova、burst 等特效层次。
- 加入渐变能量核心、亮边、扇形轮廓、冲击波刻度、斩击弧线、碎片粒子和投射物尾迹。
- 未更改技能数值、冷却、法力消耗或伤害计算。

### Maps 与 Circumstance

- 8 种地表纹理均升级为 512×512：camp、desert、forest、grave、lava、snow、swamp、temple。
- 17 类环境物件资源：树木、枯树、岩石、墓碑、柱体、雕像、仙人掌、棕榈、骨堆、火盆、帐篷、马车、水晶、蘑菇、芦苇等。
- 增强低空雾、环境光、雪粒、沙尘、火星和沼泽孢子等氛围层。

## 自动化验证

- `node --check game.js`：通过。
- 完整数值审计与回归套件：115/115 通过，0 失败。
- 210 个技能施放探针（常规角色伤害与零武器伤害两组）：均无施放异常、均有可观察效果。
- 149+ 个 SVG 资源解析检查：无 XML/SVG 语法错误。
- CSS：292 条规则，0 解析错误。
- PWA 离线缓存：已登记全部美术目录资源；159 个美术资源文件均存在。
- ZIP 完整性检查：通过。

## 未完成的验证

Chromium headless 启动后在 25 秒限制内未能完成页面 DOM 输出，因此本轮没有通过浏览器截图验收；iPhone Safari 真机验收也尚未完成。上述测试通过不等于已完成设备端视觉验收。

## 游戏逻辑与兼容性

本轮只更换/增加美术资源与渲染表现，不调整装备属性、掉落概率、怪物数值、技能伤害、任务、地图连接或战斗规则。存档继续沿用原键名，版本号升至 55。

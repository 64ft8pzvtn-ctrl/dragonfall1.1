# Dragonfall 2.09

基于 **Dragonfall_2.08** 原项目直接升级，没有另起项目。保留原有五幕地图、区域、任务、装备与掉落、符文/宝石、佣兵、难度、传送小站、PWA 与已有职业内容。

## 本版新增：Necromancer 技能树

新增死灵法师三棵技能树，共 30 项技能：

1. **Summoning Spells**：Skeleton Mastery、Raise Skeleton、Clay Golem、Golem Mastery、Raise Skeletal Mage、Blood Golem、Summon Resist、Iron Golem、Fire Golem、Revive。
2. **Poison and Bone Spells**：Teeth、Bone Armor、Poison Dagger、Corpse Explosion、Bone Wall、Poison Explosion、Bone Spear、Bone Prison、Poison Nova、Bone Spirit。
3. **Curses**：Amplify Damage、Dim Vision、Weaken、Iron Maiden、Terror、Confuse、Life Tap、Attract、Decrepify、Lower Resist。

## 已接入功能

- 技能树分栏、技能等级、需求等级、前置技能、每项最高 20 级。
- 技能点学习、推荐加点、技能重置；学习后的技能可分配到四格技能栏。
- 召唤物有独立位置、生命、持续时间、移动与自动攻击；包含骷髅战士、骷髅法师、魔像和复生怪物类别。
- 骨系投射物、骨甲吸收、毒系持续伤害、尸体爆炸、骨墙/骨牢区域效果。
- 诅咒接入敌人战斗状态：增伤、致盲、削弱、反噬、恐惧、混乱、吸血、吸引、减速与降低元素抗性。
- Necromancer 技能等级、技能栏和召唤物状态随角色存档保存。

## 存档兼容

- 沿用原本 `dragonfall-save-v24` 本地存档键，不清空旧角色。
- 存档结构版本从 37 升至 38；2.08 及更早的有效存档仍可读取。
- 新增死灵法师技能数据采用独立字段，不覆盖 Amazon、Assassin、Barbarian 的技能数据。

## 本版验证

- `game.js` 通过 Node.js 语法检查。
- 已检查死灵法师技能数据：三棵树、30 个 ID、30 个名称、30 条描述、30 条协同字段、30 条前置字段和 30 个等级字段数量一致；所有前置技能 ID 均可解析。
- 已检查技能树入口、学习/重置事件、技能栏绑定、施放分派和存档读写字段。
- ZIP 完整性检查通过。
- 未声称完成 iPhone Safari 真机测试或完整游戏平衡测试。

## 数值与战斗行为说明

本版已经将 30 项技能接入项目战斗系统，但部分机制采用 Dragonfall 现有战斗系统实现的简化版本（例如骨墙/骨牢为区域控制效果，召唤物使用项目内的 AI 战斗逻辑）。本次工作环境中无法重新读取此前对话里完整的 `setSkillStats()` / `sspecial()` 原始代码文本，因此本版技能数值公式和协同显示是可运行的项目内实现，**不能标称为原始公式逐项原样移植**。如需逐项对齐你提供的原始公式，需要再对照原始代码校准。

## 运行

解压后打开 `index.html`，或部署为静态站点/PWA。建议横屏游玩。


## 2.10 新增：Druid 技能树

- Elemental Skills、Shape Shifting Skills、Summoning Skills 三棵技能树，共 30 项技能。
- 按用户提供的 `skills` ID、`skillName`、`sdesc`、`ssyn`、`postreq` 顺序建立技能数据；前置技能支持多项条件。
- 接入技能等级限制、技能点学习/重置、推荐加点、技能栏配置、施放冷却和本地存档。
- 元素技能包含火焰/冰霜/物理风系攻击、区域持续伤害与护甲吸收；变形技能接入狼人/熊人强化、近战连击、吸血、毒素和眩晕；召唤技能接入乌鸦、藤蔓、灵狼、恐狼、灰熊及灵宠增益/恢复/反伤。
- 存档版本提升为 39（2.10），保留 2.09 及更早存档读取；新增 `druidSkillRanks` 与 `druidSkillBar` 独立字段。

### 数值说明
技能描述、树结构、ID、等级门槛和前置关系按本次提供的数据录入。技能面板数值和战斗倍率已适配 Dragonfall 的现有成长/战斗接口；部分技能的持续时间、召唤 AI、形态加成和区域效果采用项目内简化实现，不宣称与原始计算器的每个数值公式完全逐项一致。


## 2.11 新增：Sorceress 女巫技能树

- Cold Spells、Lightning Spells、Fire Spells 三棵技能树，共 30 项技能。
- 按本次提供的 30 个技能 ID、名称、描述、协同说明和前置关系录入；需求等级按技能树行级别 1/6/12/18/24/30 计算。
- 接入技能点学习、每项 20 级上限、前置条件、推荐加点、重置、四格技能栏和存档读写。
- 冰霜系包含减速/冻结、冰霜投射物和范围暴风雪；闪电系包含多发电弧、范围静电场、传送、能量护盾与持续雷暴；火焰系包含火球/火墙/陨石/火焰喷射、武器附魔和 Hydra 自动攻击。
- Sorceress 独立技能等级与技能栏存档字段，不覆盖其他职业；存档版本提升至 40，版本号 2.11，继续使用原本本地存档键，兼容 2.10 及更早版本。

### 数值与测试说明

技能树结构、ID、名称、描述、前置关系与协同文本按用户提供的数据录入。技能面板数值及战斗倍率采用 Dragonfall 现有系统的适配公式，不是 Diablo II 原始 `setSkillStats()` 的逐行原样移植；部分效果（例如冰霜球、火墙、能量护盾的具体判定）为项目内简化实现。已通过 Node.js 语法检查、30 项技能数据数量/ID 唯一性/前置 ID 解析检查及 ZIP 完整性检查；未完成浏览器端全流程和 iPhone Safari 真机测试。


## 2.12 新增：Paladin 圣骑士技能树

- 新增 Defensive Auras、Offensive Auras、Combat Skills 三棵技能树，共 30 项技能。
- 按提供的 pt1/pt2/pt3 技能 ID、前置条件、需求等级、技能说明及协同说明建立技能数据。
- 加入圣骑士独立技能点分配、技能等级、推荐加点、重置、技能栏设置与释放入口。
- 战斗技能接入现有近战命中、魔法投射物、范围特效和冷却机制；灵气可激活并保留持续时间，Prayer/Meditation 提供持续恢复。
- 圣骑士技能等级和技能栏独立保存；存档版本提升至 41，继续使用原本本地存档键，兼容 2.11 及更早版本。
- 本版将提供的核心数值关系转成当前游戏战斗数值；技能展示/战斗系数仍是游戏内平衡实现，并非逐条逐字段复刻原始 setSkillStats 全公式。

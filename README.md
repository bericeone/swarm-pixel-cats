<div align="center">
  <img src="./assets/logo.png" alt="Swarm 像素猫猫军团" width="96" height="96" style="image-rendering: pixelated;" />
  <h1>Swarm 像素猫猫军团（<code>swarm-pixel-cats</code>）</h1>
  <p><b>将 Antigravity 原生 <code>/swarm</code> 集群面板的小蜜蜂替换为可爱像素猫猫军团的只读侧栏插件</b></p>

  <p>
    <a href="https://github.com/bericeone/swarm-pixel-cats"><img src="https://img.shields.io/badge/version-v1.0.0-8b5cf6.svg" alt="version" /></a>
    <img src="https://img.shields.io/badge/Antigravity-2.0%20%2F%20Sidecar-6366f1.svg" alt="Antigravity" />
    <img src="https://img.shields.io/badge/Platform-Windows%20%7C%20macOS%20%7C%20Linux-10b981.svg" alt="Platform" />
    <a href="./LICENSE"><img src="https://img.shields.io/badge/License-MIT-3b82f6.svg" alt="License: MIT" /></a>
  </p>
</div>

> 与官方 `/swarm` 集群共享同一套只读本地数据，不修改客户端主体文件、不干扰 Agent 运行。支持 **Overview（概览）**、**Board（消息板）**、**Members（成员）** 与 **Graph（蜂巢 Hive + 提及图 Mentions）** 全视图实时追踪。

<div align="center">
  <img src="./docs/screenshots/01-graph-hive.png" alt="Graph 蜂巢猫猫图谱" width="96%" /><br />
  <sub><b>Graph → Hive 蜂巢猫猫图谱</b>：中央六边形为佩戴金色皇冠的协调者猫王，四周实时展示各线程中干活、完成与蜷坐打呼噜（<code>Zzz</code>）的多彩猫猫 Worker</sub>
</div>

---

## ✨ 核心特性

### 1. 戴皇冠猫王 + 12 色系多彩猫猫军团
- **协调者猫王（`@coordinator`）**：专属金色小皇冠像素立绘，在所有视图中拥有统一辨识度。
- **自动分配专属毛色**：基于成员名称哈希，为每个 Worker 自动分配 11 种高辨识度毛色（紫、粉、薄荷青、琥珀金、天蓝、橘橙、霓虹粉、翠绿、柠黄、薰衣草、蔚蓝、珊瑚红），同一成员在 Overview / Board / Members / Hive / Mentions 保持完全一致的配色。
- **64×64 锐利像素渲染**：全视图统一正方形像素比例与 `image-rendering: pixelated`，在高分屏下边缘清晰不发糊、不变形。

### 2. 7 种多节拍差异化编舞（告别鬼畜抽搐）
- **严格互斥双帧切换**：彻底避免双帧重叠残影，以 `1.18s–1.66s` 的自然 Q 版节拍切换动作，并按成员名自动错开相位（`--cat-delay`），群猫各干各的、不再齐刷刷机械抖动。
- **7 种差异化工作编舞（`4.8s–6.2s` 多节拍组合动作）**：
  - `king`（协调者猫王）：稳重左右巡视 + 自信小跳 + 点头指挥
  - `hop`：蓄力挤压弹性跳 + 左右轻摇 + 可爱双连小跳
  - `sway`：哼歌打拍子式左右摇摆 + 雀跃轻跳
  - `patrol`：左右小碎步巡逻 + 停步歪头张望
  - `cheer`：元气双连跳加油 + 开心轻扭
  - `groovin`：顺滑 8 字律动摇摆
  - `curious`：歪头好奇停顿 + “叮”一下灵光轻跳
- **全状态独立表现**：
  - **干活中（`working`）**：互斥双帧 + 专属多节拍编舞
  - **等待回复（`waiting_on`）**：平时乖乖待机，偶尔举爪探头张望 + 轻柔歪头
  - **需要确认（`needs_you`）**：轻快双连跳举爪呼唤
  - **待机休眠（`parked` / 蜂巢 `idle`）**：蜷坐闭眼冒出 `Zzz` + 不同步的自然呼吸起伏
  - **空闲/完成（`landed`）**：柔和轻呼吸与微微歪头
  - **异常提醒（`issue`）**：间歇性轻晃提示；并完整尊重系统 `prefers-reduced-motion` 无障碍设置

### 3. 全视图原生只读适配
- 默认同时启用 **Overview**、**Board**、**Members** 与 **Graph（Hive 蜂巢 + Mentions 提及图 + 历史回放与 GIF 导出）**。
- 只读消费 Antigravity 原生 `/swarm` 磁盘状态（`board.jsonl` / `members.json` / `plan.json` / `view.json`），零侵入、随时可启用或卸载。

---

## 📸 界面效果一览

<table>
  <tr>
    <td width="50%" align="center">
      <img src="./docs/screenshots/02-members.png" alt="Members 成员列表" /><br />
      <sub><b>Members 成员列表</b>：区分协调者、<code>ACTIVE</code> 干活中与 <code>STANDING BY</code> 蜷坐 <code>Zzz</code> 休眠态</sub>
    </td>
    <td width="50%" align="center">
      <img src="./docs/screenshots/03-overview.png" alt="Overview 集群概览" /><br />
      <sub><b>Overview 集群总览</b>：任务进度环、运行中卡片猫猫徽章与底部全员快速筛选</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <img src="./docs/screenshots/04-graph-mentions.png" alt="Graph 提及关系图" /><br />
      <sub><b>Graph → Mentions 提及关系图</b>：像素猫猫节点、<code>@mention</code> 通信脉络与回放/GIF 导出</sub>
    </td>
    <td width="50%" align="center">
      <img src="./docs/screenshots/05-cat-sprites-showcase.png" alt="角色差分与12色系图鉴" /><br />
      <sub><b>角色差分与 12 色系图鉴</b>：猫王与 Worker 四态差分 + 12 色自动配色与编舞一览</sub>
    </td>
  </tr>
</table>

---

## 📦 安装指南

### 前置要求
- **Google Antigravity 2.0+** 客户端（Windows / macOS / Linux 通用）
- **Node.js 18+**（可执行 `node -v` 检查）

### 1. 克隆仓库并执行安装

```bash
git clone https://github.com/bericeone/swarm-pixel-cats.git
cd swarm-pixel-cats
node install.cjs
```

`install.cjs` 会自动：
1. 将 `plugin.json`、`assets/`、`skills/`、`sidecars/` 复制到 `~/.gemini/config/plugins/swarm-pixel-cats`（也支持通过环境变量 `ANTIGRAVITY_CONFIG_DIR` 自定义配置目录）；
2. 将当前环境的 Node 可执行路径写入已安装插件的 `sidecars/cat_swarm_board/sidecar.json`。

### 2. 启用与打开面板

1. 打开 Antigravity 的 **Plugins Manager（插件管理）**，确认 **`Swarm 像素猫猫军团`** 已处于启用状态（首次安装建议重启一次客户端让 Sidecar 生效）。
2. 在正在运行 `/swarm` 的对话中，通过任一方式打开猫猫面板：
   - 点击右侧辅助面板顶部的 **`+`** 按钮，选择 **`Swarm 猫猫军团`**；
   - 或在聊天框直接输入 `/swarm-pixel-cats`，点击返回的一键打开胶囊按钮。

---

## ❓ 常见问题

**Q：安装后为什么点官方的 `🐝 Swarm` 标签页里还是小蜜蜂？**
> `swarm-pixel-cats` 是一个**独立的只读 Sidecar 侧栏插件**，不会覆盖或破坏官方内置的 `🐝 Swarm` 标签页。请在右侧面板顶部点击 **`+`** 选择 **`Swarm 猫猫军团`**，或在对话中输入 `/swarm-pixel-cats` 打开新面板。

**Q：如何卸载？**
> 在 **Plugins Manager** 中禁用插件，并删除 `~/.gemini/config/plugins/swarm-pixel-cats` 目录即可，不残留任何客户端补丁。

---

## 📁 目录结构

```text
swarm-pixel-cats/
├── plugin.json                  # Antigravity 插件清单
├── install.cjs                  # 跨平台一键安装脚本
├── assets/
│   ├── logo.png                 # 插件图标
│   ├── sprites/                 # 原尺寸像素猫猫 8 帧立绘
│   └── sprites_64/              # 64×64 像素精灵资源
├── sidecars/cat_swarm_board/    # 只读 Swarm 面板前后端（含多节拍猫猫编舞）
├── skills/swarm-pixel-cats/     # /swarm-pixel-cats 斜杠指令与胶囊打开指引
└── docs/screenshots/            # README 展示截图
```

## 📄 License

本项目基于 [MIT License](./LICENSE) 开源。

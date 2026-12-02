# Swarm 像素猫猫军团 (`swarm-pixel-cats`)

将 Antigravity 原生 `/swarm` 集群面板的小蜜蜂替换为可爱像素猫猫军团的只读侧栏插件：

- **协调者猫王**：佩戴金色皇冠，专属稳重巡视/指挥编舞（`king`）。
- **多彩猫猫 Worker**：按成员名自动分配专属毛色，干活时分配 6 种差异化多节拍动作（弹性跳、摇摆打拍子、左右巡逻、元气双连跳、8 字律动、好奇歪头），并错开动画相位。
- **全视图与全状态适配**：完整支持 **Overview（概览）**、**Board（消息板）**、**Members（成员）** 与 **Graph（蜂巢 Hive + 提及图 Mentions）**；涵盖工作、等待探头、呼叫确认、休眠打呼噜（`Zzz`）、平静待机与异常提醒状态。

## 安装方式

```bash
node install.cjs
```

安装脚本会自动将插件复制到 `~/.gemini/config/plugins/swarm-pixel-cats` 并写入当前环境的 Node 可执行路径。

## 使用方式

1. 在 Antigravity 的 **Plugins Manager** 中确认 `Swarm 像素猫猫军团` 已启用（首次安装可重启客户端生效）。
2. 在运行 `/swarm` 的对话中，点击右侧侧栏标签页的 **`+`** 选择 **`Swarm 猫猫军团`**，或在聊天框输入 `/swarm-pixel-cats` 获取一键打开胶囊按钮。

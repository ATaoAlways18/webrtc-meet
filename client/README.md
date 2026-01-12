# WebRTC Meet - Professional Online Meeting System (Frontend)

![WebRTC Meet Screenshot](https://example.com/webrtc-meet-screenshot.png)

**WebRTC Meet** 是一个基于 WebRTC 技术的高质量在线会议系统，专注于提供流畅、安全的实时视频会议体验。

## 🌟 核心特点

- ✅ **专业级 UI**：响应式设计，适用于所有设备
- ✅ **核心 WebRTC 功能**：音视频通信、媒体控制
- ✅ **模块化架构**：清晰的代码组织，便于扩展
- ✅ **企业级安全**：DTLS 和 SRTP 加密保障通信安全
- ✅ **求职利器**：展示 WebRTC 深度理解的完美项目

## 📂 项目结构

client/
├── public/ # 静态资源
│ └── index.html # 主页面
├── src/
│ ├── client/ # 应用核心逻辑
│ │ ├── index.js # 应用入口
│ │ ├── webrtc/ # WebRTC 实现
│ │ │ ├── webrtc.js # WebRTC 主逻辑
│ │ │ └── webrtcUtils.js # WebRTC 工具函数
│ │ └── ui/ # UI 逻辑
│ │ └── ui.js # UI 状态管理
│ └── utils/ # 通用工具
│ └── generateMeetingId.js # 会议 ID 生成
├── package.json # 项目依赖
└── README.md # 项目文档

## 🛠️ 快速开始

### 1. 安装依赖

```bash
cd client
npm install

### 2. 启动开发服务器
npx http-server

### 3. 访问应用
打开浏览器访问 http://localhost:8080.

🔧 开发指南
1. 代码规范
使用 ES6+ 语法
代码注释遵循 JSDoc 标准
采用模块化设计原则

2. 主要文件说明

| 文件路径 | 职责 | 亮点 |
|---------|------|------|
| `src/client/webrtc.js` | WebRTC 核心逻辑 | 实现了完整的 WebRTC 连接流程 |
| `src/client/webrtcUtils.js` | WebRTC 工具函数 | 提供了可重用的 WebRTC 实用方法 |
| `src/client/ui.js` | UI 状态管理 | 管理应用状态和用户交互 |
| `src/utils/generateMeetingId.js` | 会议 ID 生成 | 简单但有效的唯一 ID 生成器 |

3. 测试指南
单元测试：已实现基础测试框架（待完善）
手动测试：
在两个不同浏览器中打开应用
创建会议并分享会议 ID
验证音视频功能

🚀 未来开发路线图
| 优先级 | 功能 | 描述 | 预期完成时间 |
|--------|------|------|------------|
| 🔴 高 | 信令服务器 | 实现 WebSocket 信令服务器 | 2026-1-13 |
| 🟠 中 | AI 背景模糊 | 使用 WebRTC API 实现背景模糊 | 2026-1-20 |
| 🟠 中 | 屏幕共享 | 实现屏幕共享功能 | 2026-1-30 |
| 🟢 低 | 录制功能 | 实现会议录制 | 2023-2-5 |
| 🟢 低 | 实时聊天 | 添加文本聊天功能 | 2023-2-10 |





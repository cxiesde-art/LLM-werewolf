# AI 狼人杀 / AI Werewolf 🐺

[English](#english) | [中文](#中文)

---

## 中文

### 🎮 项目简介

AI 狼人杀是一款基于大语言模型（LLM）的智能狼人杀游戏。玩家可以与 AI 驱动的角色进行对战，体验智能化的推理和策略对抗。

### ✨ 核心功能

#### 🎯 游戏特色
- **9人标准局**：3狼、1预言家、1女巫、1猎人、3平民
- **千人千面**：可为不同角色配置不同的 AI 模型
- **全语音交互**：支持麦克风语音输入
- **多语言支持**：中文、English、한국어

#### 🤖 AI 智能系统
- **狼人阵营**：AI 狼人会协作杀人、悍跳预言家、伪装好人
- **神职阵营**：AI 预言家会主动跳身份，女巫会策略性用药
- **平民阵营**：AI 平民会分析发言、推理狼人

#### 🎭 完整游戏流程
- **夜晚阶段**：狼人杀人、预言家查验、女巫用药
- **警长竞选**：上警发言、退水环节、投票选举
- **白天讨论**：轮流发言、分析推理
- **公投出局**：投票放逐可疑玩家
- **猎人开枪**：死亡时可带走一人

### 🛠️ 技术栈

- **前端框架**：Next.js 16 + React + TypeScript
- **状态管理**：Zustand
- **样式**：Tailwind CSS
- **AI 接口**：OpenAI 格式 API（支持多家提供商）

### 📦 支持的 AI 提供商

| 提供商 | 默认模型 | 备注 |
|--------|----------|------|
| DeepSeek | deepseek-chat | 官方 API |
| Google Gemini | gemini-3.1-pro-preview | 推荐 |
| 智谱 GLM | glm-4-flash | 免费额度 |
| Groq | llama-3.3-70b-versatile | 免费极速 |
| OpenRouter | llama-3.1-8b-instruct:free | 多模型聚合 |
| 硅基流动 | DeepSeek-V3 | 国内友好 |
| 自定义 | - | 任何 OpenAI 格式 |

### 🚀 快速开始

#### 环境要求
- Node.js 18+
- npm 或 yarn

#### 安装步骤

```bash
# 克隆项目
git clone https://github.com/your-username/werewolf.git
cd werewolf

# 安装依赖
npm install

# 启动开发服务器
npm run dev
```

#### 配置 AI 模型

1. 打开游戏页面，点击右上角设置图标
2. 选择 AI 提供商
3. 输入 API Key
4. 可选择开启「千人千面」为不同角色配置不同模型

### 🎮 游戏玩法

1. **选择身份**：随机分配或指定角色
2. **开始游戏**：进入第一个夜晚
3. **夜晚行动**：根据身份执行对应操作
4. **警长竞选**：决定是否上警并发表竞选宣言
5. **退水环节**：候选人可选择退水
6. **投票选警长**：为支持的候选人投票
7. **白天讨论**：轮流发言分析局势
8. **公投放逐**：投票决定放逐目标
9. **循环往复**：直到一方获胜

### 🏆 胜利条件

- **好人阵营**：所有狼人被放逐或击杀
- **狼人阵营**：平民或神职人数少于狼人

### 📝 开发说明

```bash
# 构建生产版本
npm run build

# 运行生产版本
npm start

# 代码检查
npm run lint
```

---

## English

### 🎮 Project Overview

AI Werewolf is an intelligent Werewolf game powered by Large Language Models (LLMs). Players can battle against AI-driven characters, experiencing intelligent reasoning and strategic gameplay.

### ✨ Core Features

#### 🎯 Game Features
- **9-Player Standard**: 3 Wolves, 1 Seer, 1 Witch, 1 Hunter, 3 Villagers
- **Role-Specific AI**: Configure different AI models for different roles
- **Voice Input**: Microphone speech recognition support
- **Multi-Language**: 中文、English、한국어

#### 🤖 Intelligent AI System
- **Wolf Team**: AI wolves collaborate on kills, fake Seer claims, disguise as villagers
- **God Roles**: AI Seer claims early, Witch uses potions strategically
- **Villagers**: AI villagers analyze speeches and deduce wolves

#### 🎭 Complete Game Flow
- **Night Phase**: Wolf kills, Seer checks, Witch potions
- **Sheriff Election**: Campaign speeches, withdrawal phase, voting
- **Day Discussion**: Turn-based speaking, analysis and reasoning
- **Public Voting**: Vote to exile suspicious players
- **Hunter Shot**: Take someone down when dying

### 🛠️ Tech Stack

- **Frontend**: Next.js 16 + React + TypeScript
- **State Management**: Zustand
- **Styling**: Tailwind CSS
- **AI Interface**: OpenAI format API (multiple providers)

### 📦 Supported AI Providers

| Provider | Default Model | Notes |
|----------|---------------|-------|
| DeepSeek | deepseek-chat | Official API |
| Google Gemini | gemini-3.1-pro-preview | Recommended |
| GLM | glm-4-flash | Free tier |
| Groq | llama-3.3-70b-versatile | Free & fast |
| OpenRouter | llama-3.1-8b-instruct:free | Multi-model |
| SiliconFlow | DeepSeek-V3 | China-friendly |
| Custom | - | Any OpenAI format |

### 🚀 Quick Start

#### Requirements
- Node.js 18+
- npm or yarn

#### Installation

```bash
# Clone the repository
git clone https://github.com/your-username/werewolf.git
cd werewolf

# Install dependencies
npm install

# Start development server
npm run dev
```

#### Configure AI Model

1. Open the game page, click the settings icon (top-right)
2. Select AI provider
3. Enter API Key
4. Optionally enable "Role-Specific AI" for different models per role

### 🎮 How to Play

1. **Choose Role**: Random assignment or select specific role
2. **Start Game**: Enter the first night
3. **Night Actions**: Perform actions based on your role
4. **Sheriff Election**: Decide whether to run and give campaign speech
5. **Withdrawal Phase**: Candidates can withdraw from election
6. **Vote for Sheriff**: Vote for your preferred candidate
7. **Day Discussion**: Take turns speaking and analyzing
8. **Public Vote**: Vote to exile a target
9. **Repeat**: Continue until one side wins

### 🏆 Win Conditions

- **Village Team**: All wolves are exiled or killed
- **Wolf Team**: Villagers or gods outnumbered by wolves

### 📝 Development

```bash
# Build for production
npm run build

# Run production
npm start

# Lint code
npm run lint
```

---

## 📄 License

MIT License

## 🙏 Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- Powered by various LLM providers
- Inspired by the classic Werewolf party game

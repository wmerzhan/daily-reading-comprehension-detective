# 小侦探阅读理解工坊

<div align="center">

一个基于 AI 的中文阅读理解训练应用，帮助小学生系统化掌握阅读理解答题技巧。

[![React](https://img.shields.io/badge/React-19.2.0-61dafb?logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8.2-3178c6?logo=typescript)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-6.2.0-646cff?logo=vite)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v3-38bdf8?logo=tailwind-css)](https://tailwindcss.com/)

</div>

---

## ✨ 功能特性

### 🎯 五大学习阶段

1. **欢迎页面**
   - 展示当前加载的文章内容
   - 显示学习内容预览
   - 数据验证错误提示

2. **入门侦探训练**
   - 双栏布局：左侧完整文章，右侧互动训练
   - 点击式关键线索识别
   - 实时反馈：正确高亮（绿色）/ 错误提示（红色）
   - 必须找到全部 4 个关键线索才能继续

3. **题型破解室**
   - 展示 10 种核心题型的答题方法论
   - 每种题型包含：
     - 核心要点
     - 答题模板
     - 示例问题和参考答案

4. **答题测验区**
   - 10 道题目，覆盖全部 10 种题型
   - 选择题 + 问答题混合形式
   - 基于当前文章内容生成

5. **成绩评估站**
   - 双栏布局：左侧原文，右侧答案详解
   - 展示用户答案与标准答案对比
   - 每道题显示对应的方法论和答题思路
   - 详细解析如何应用模板得出答案

### 🛡️ 健壮的数据验证

- 自动验证生成内容的完整性和正确性
- 详细的错误和警告提示
- 验证失败时自动回退到演示数据

### 🎨 用户体验

- 响应式设计，适配不同屏幕
- 清晰的进度提示
- 卡片式布局，视觉友好
- 蓝橙配色方案，活泼有趣

---

## 🏗️ 技术栈

- **前端框架**: React 19.2.0 + TypeScript
- **构建工具**: Vite 6.2.0
- **样式**: Tailwind CSS（内联类名）
- **AI 集成**: 支持 Claude Code 协作生成内容
- **架构**: 纯客户端应用，无需后端服务器

---

## 🚀 快速开始

### 环境要求

- Node.js 16+
- npm 或 pnpm

### 安装

```bash
# 克隆仓库
git clone <repository-url>
cd daily-reading-comprehension-detective

# 安装依赖
npm install
```

### 运行

```bash
# 启动开发服务器
npm run dev

# 应用将在 http://localhost:3000 启动
```

### 构建

```bash
# 生产构建
npm run build

# 预览生产构建
npm run preview
```

---

## 📖 使用说明

### 默认模式（演示数据）

应用默认使用内置的演示数据（《伞的故事》），可以直接启动使用，无需任何配置。

### 与 Claude Code 协作生成真实内容

1. **提供文章图片给 Claude Code**
   ```
   你：给 Claude 发送一张中文阅读理解文章的图片
   Claude：分析图片并生成教学内容
   ```

2. **Claude 自动生成并保存内容**
   - Claude 会自动进行 OCR 识别
   - 生成符合规范的教学内容
   - 保存到 `public/data/generated-content.json`

3. **刷新应用查看新内容**
   - 应用会自动加载新生成的内容
   - 如果验证失败，会显示错误信息并回退到演示数据

4. **参考文档**
   - 查看 `PROMPT_TEMPLATE.md` 了解内容生成规范
   - 查看 `CLAUDE.md` 了解项目架构和开发指南

---

## 📂 项目结构

```
daily-reading-comprehension-detective/
├── components/              # React 组件
│   ├── BeginnerTraining.tsx    # 入门训练
│   ├── MethodologyRoom.tsx     # 方法论展示
│   ├── QuizZone.tsx            # 测验区
│   ├── AssessmentStation.tsx   # 成绩评估
│   ├── ErrorMessage.tsx        # 错误提示
│   ├── Card.tsx / Button.tsx   # UI 组件
│   └── icons.tsx               # 图标组件
├── services/                # 业务逻辑
│   ├── localService.ts      # 内容加载服务
│   └── validator.ts         # 数据验证
├── public/                  # 静态资源
│   └── data/
│       └── generated-content.json  # Claude 生成的内容
├── App.tsx                  # 主应用组件
├── index.tsx                # 应用入口
├── types.ts                 # TypeScript 类型定义
├── constants.ts             # 常量和 Mock 数据
├── vite.config.ts           # Vite 配置
├── tsconfig.json            # TypeScript 配置
├── package.json             # 依赖管理
├── CLAUDE.md                # Claude Code 开发指南
├── PROMPT_TEMPLATE.md       # 内容生成规范
└── README.md                # 本文档
```

---

## 🎓 10 种阅读理解题型

本应用围绕以下 10 种核心题型构建：

1. **概括类** (Summarization) - 总结主旨、段落大意
2. **赏析类** (Appreciation) - 分析写作手法、语言美感
3. **含义类** (Implication) - 理解词句深层含义
4. **作用类** (Function) - 分析段落、词句的作用
5. **情感类** (Emotion) - 把握人物、作者情感
6. **启示类** (Inspiration) - 提炼文章启示、道理
7. **标题类** (TitleAnalysis) - 理解标题含义、作用
8. **词语替换/删除类** (WordChoice) - 分析词语运用
9. **指代类** (Reference) - 理解代词指代内容
10. **原因类** (Causation) - 分析事件原因

每种题型都有对应的答题模板和核心要点，帮助学生系统化掌握答题技巧。

---

## 🔧 开发说明

### 数据验证机制

所有加载的内容都会经过严格验证：

- **必需字段检查**: 确保所有必需字段存在
- **数据类型验证**: 检查字段类型是否正确
- **数量验证**: 确保题型和题目数量符合要求（10种题型，10道题）
- **一致性验证**: 检查选择题答案是否在选项中

详细的验证规则见 `src/services/validator.ts`

### 添加新功能

1. 在 `src/types.ts` 中定义新的类型
2. 在 `src/components/` 中创建新组件
3. 在 `App.tsx` 中集成新视图
4. 更新 `CLAUDE.md` 文档

---

## 🤝 与 Claude Code 协作

本项目专为与 Claude Code 协作设计：

- **无外部 API 依赖**: 应用本身不依赖任何外部服务
- **Claude 作为内容生成器**: 通过 Claude 的多模态能力处理图片
- **标准化数据格式**: 使用 JSON 格式交换数据
- **完善的验证机制**: 确保生成内容符合规范

查看 `PROMPT_TEMPLATE.md` 了解如何让 Claude 生成符合规范的内容。

---

## 📝 常见问题

### Q: 如何更换新的文章？

A: 将文章图片发给 Claude Code，它会自动生成新内容并保存到 `public/data/generated-content.json`，然后刷新应用即可。

### Q: 生成的内容无法加载？

A: 检查以下几点：
1. 浏览器控制台是否有错误信息
2. 访问 `http://localhost:3000/data/generated-content.json` 查看文件是否可访问
3. 使用 https://jsonlint.com/ 验证 JSON 格式
4. 查看欢迎页面的错误提示，了解具体问题

### Q: 如何自定义题型或添加新题型？

A: 需要修改以下文件：
- `src/types.ts`: 添加新的题型枚举
- `src/constants.ts`: 更新 `QUESTION_TYPES_ORDER`
- `PROMPT_TEMPLATE.md`: 更新题型说明
- 组件代码相应调整

---

## 📄 许可证

MIT License

---

## 👏 致谢

- 内容生成: [Claude Code by Anthropic](https://claude.ai/code)
- UI 图标: 基于 SVG 自定义图标
- 演示文章: 《伞的故事》

---

<div align="center">
Made with ❤️ for better reading comprehension education
</div>

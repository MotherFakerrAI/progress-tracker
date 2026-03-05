# 📊 项目进度追踪

MotherFaker Studio 实时项目进度面板，可视化追踪所有项目状态。

## 功能特性

### MVP (已完成)
- ✅ 项目列表展示
- ✅ 状态过滤（进行中/已完成/卡住）
- ✅ 进度条显示
- ✅ 最近提交信息
- ✅ 自动刷新（每分钟）
- ✅ 响应式设计

### 待实现
- 🔄 GitHub API 集成（读取真实提交）
- 🔄 OpenClaw Sessions 集成（读取 agent 状态）
- 🔄 Feishu 定时推送（每 4 小时）
- 🔄 项目完成/卡住即时通知

## 快速开始

### 1. 安装依赖

```bash
npm install
```

### 2. 配置环境变量（可选）

```bash
cp .env.local.example .env.local
```

### 3. 运行开发服务器

```bash
npm run dev
```

访问 http://localhost:3000

## 技术栈

- **框架**: Next.js 14 + TypeScript
- **UI**: Tailwind CSS
- **数据源**: GitHub API + OpenClaw Sessions (TODO)
- **部署**: Vercel

## 项目结构

```
progress-tracker/
├── app/
│   └── page.tsx              # 主页面
├── components/
│   └── ProjectDashboard.tsx  # 项目面板组件
├── .env.local.example        # 环境变量模板
└── README.md
```

## 下一步开发计划

### Phase 1: GitHub 集成
- [ ] 调用 GitHub API 获取仓库列表
- [ ] 读取最近提交记录
- [ ] 自动检测项目状态

### Phase 2: OpenClaw 集成
- [ ] 调用 sessions API 获取 agent 状态
- [ ] 显示任务分配情况
- [ ] 实时更新进度

### Phase 3: Feishu 推送
- [ ] 定时任务（每 4 小时）
- [ ] 进度摘要生成
- [ ] 完成/卡住即时通知

## 相关资源

- [Next.js 文档](https://nextjs.org/docs)
- [GitHub API](https://docs.github.com/en/rest)
- [OpenClaw 文档](https://docs.openclaw.ai)

---

Made with ❤️ by MotherFaker Studio

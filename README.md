# AskCZ Tech - 企业级数字员工服务平台官网

![AskCZ Tech Logo](public/og-image.png)

## 项目简介

AskCZ Tech 官方网站，为企业提供AI数字员工解决方案。通过7x24小时不间断的数字劳动力，帮助企业实现自动化运营，降低成本70%，提升效率300%以上。

## 核心功能

- 🚀 **数字员工控制面板** - 实时监控和管理数字员工状态
- 💰 **成本节约70%以上** - 相比传统人力大幅降低运营成本
- ⚡ **效率提升300%** - 自动化流程和智能决策
- 🌙 **7x24小时服务** - 永不休息的数字员工团队
- 🛡️ **企业级安全** - ISO 27001认证，GDPR合规

## 技术栈

- **前端框架**: Next.js 16.1.6 (App Router)
- **开发语言**: TypeScript 5.9.3
- **样式方案**: Tailwind CSS 4.2.1
- **图标库**: lucide-react
- **部署平台**: Vercel / Netlify

## 快速开始

### 环境要求
- Node.js 18+
- npm 9+ 或 yarn 1.22+

### 安装依赖
```bash
npm install
```

### 启动开发服务器
```bash
npm run dev
```
访问 [http://localhost:3000](http://localhost:3000)

### 构建生产版本
```bash
npm run build
npm start
```

## 项目结构

```
askcz-website/
├── public/                 # 静态资源
├── src/                   # 源代码
│   ├── app/              # Next.js App Router
│   ├── components/       # React组件
│   └── styles/          # 样式文件
├── docs/                # 项目文档
├── package.json         # 项目配置
└── 配置文件
```

## 设计系统

### 色彩规范
- **主色调**: 科技蓝 (#2563eb)
- **辅助色**: 活力橙 (#f97316)
- **中性色**: 深灰 (#1f2937), 浅灰 (#f9fafb)

### 字体规范
- **英文**: Inter
- **中文**: Noto Sans SC
- **代码**: JetBrains Mono

## 部署指南

### Vercel部署 (推荐)
1. 访问 [Vercel](https://vercel.com)
2. 上传ZIP文件或连接GitHub仓库
3. 自动部署完成

### 自定义域名
1. 在Vercel添加自定义域名
2. 在阿里云DNS配置CNAME记录
3. 等待DNS生效

详细部署步骤请查看 [DEPLOYMENT_GUIDE.md](docs/DEPLOYMENT_GUIDE.md)

## 开发指南

详细开发设置请查看 [DEVELOPMENT_SETUP.md](docs/DEVELOPMENT_SETUP.md)

## 项目状态

- ✅ **首页设计完成** - 完整的设计方案和实现
- ✅ **本地开发环境正常** - 开发服务器运行中
- ⏳ **等待部署** - 需要上传到GitHub并部署到Vercel
- 📋 **文档完善** - 部署和开发指南已创建

## 相关文档

- [设计实施总结](docs/DESIGN_IMPLEMENTATION_SUMMARY.md)
- [项目状态报告](docs/PROJECT_STATUS.md)
- [开发任务清单](docs/DEVELOPMENT_TASKS.md)
- [部署指南](docs/DEPLOYMENT_GUIDE.md)
- [开发环境设置](docs/DEVELOPMENT_SETUP.md)

## 团队

- **项目负责人**: CZ
- **前端开发**: WebCZ
- **设计实施**: 根据品牌设计方向完成

## 许可证

本项目为AskCZ Tech内部项目，版权所有。

---
*最后更新: 2026-03-16*
*版本: v1.0.0*

---
name: "project-workflow-orchestrator"
description: "Master skill that orchestrates all 69 installed skills into 3 workflow clusters (developer, content creator, enterprise IT). Invoke FIRST when user starts any project to automatically select and call the right skill cluster."
---

# 🎯 项目工作流编排器 (Project Workflow Orchestrator)

## ⚠️ 最高优先级 - ALWAYS INVOKED FIRST

This is the **MASTER ORCHESTRATION SKILL**. When any project or task is requested, this skill should be consulted FIRST to determine which skill clusters to activate.

---

## 🧠 核心设计理念

本技能包含完整的 **69 个技能** 的编排知识，按 **三大工作流集群** 组织。根据项目类型自动选择并调用对应的技能集群。

---

## 📊 技能集群映射表

### 🟢 集群 A: 开发者工作流 (14+ 技能)

**触发条件**: 用户请求前端开发、后端开发、Web应用、React/Next.js项目、数据库设计、测试、部署等

**编排顺序**:
```
需求分析 → brainstorming
    ↓
架构设计 → vercel-composition-patterns, api-and-interface-design
    ↓
前端开发 → frontend-design, frontend-ui-engineering, vercel-react-best-practices, shadcn, web-design-guidelines
    ↓
后端开发 → supabase-postgres-best-practices, source-driven-development
    ↓
AI 集成 → microsoft-foundry, azure-ai
    ↓
测试验证 → agent-browser, webapp-testing, browser-testing-with-devtools
    ↓
代码质量 → code-review-and-quality, code-simplification, debugging-and-error-recovery
    ↓
版本管理 → git-workflow-and-versioning
    ↓
部署上线 → ci-cd-and-automation, shipping-and-launch
    ↓
性能优化 → performance-optimization
```

**技能清单**:
| 阶段 | 技能名 | 用途 |
|------|--------|------|
| 需求分析 | brainstorming | 结构化头脑风暴，需求分解 |
| 架构设计 | vercel-composition-patterns | React组件架构模式 |
| 架构设计 | api-and-interface-design | API和模块边界设计 |
| 前端设计 | frontend-design | 独特前端界面，避免AI通用美学 |
| 前端工程 | frontend-ui-engineering | 生产级UI构建 |
| React优化 | vercel-react-best-practices | 70+条React/Next.js性能规则 |
| UI组件 | shadcn | shadcn/ui组件库集成 |
| 设计审核 | web-design-guidelines | Web设计合规性审核 |
| 数据库 | supabase-postgres-best-practices | Postgres查询优化和最佳实践 |
| AI服务 | microsoft-foundry | AI Agent端到端部署 |
| AI配置 | azure-ai | Azure AI资源配置 |
| 浏览器测试 | agent-browser | 完整浏览器自动化 |
| Web测试 | webapp-testing | Playwright端到端测试 |
| DevTools测试 | browser-testing-with-devtools | Chrome DevTools集成测试 |
| 代码审查 | code-review-and-quality | 多维度代码审查 |
| 代码简化 | code-simplification | 消除不必要复杂度 |
| 调试 | debugging-and-error-recovery | 系统化根因分析 |
| 版本控制 | git-workflow-and-versioning | 分支和提交策略 |
| CI/CD | ci-cd-and-automation | 自动化流水线 |
| 部署 | shipping-and-launch | 发布前检查清单 |
| 性能 | performance-optimization | 性能瓶颈优化 |

---

### 🔵 集群 B: 内容创作工作流 (10+ 技能)

**触发条件**: 用户请求视频制作、图像生成、文档处理、演示文稿、社交媒体内容等

**编排顺序**:
```
创意策划 → brainstorming, idea-refine
    ↓
图像生成 → ai-image-generation, zimage-generation, vision-analysis
    ↓
视频制作 → ai-video-generation, remotion-best-practices, video-editing, beat-sync-video-editing, blitzreels-video-editing, kling-3-0
    ↓
文案编写 → docx, document-converter-suite
    ↓
演示制作 → pptx, powerpoint, super-ppt, slide-generation
    ↓
数据分析 → xlsx
    ↓
报告输出 → pdf
    ↓
OCR处理 → ocr-document-processor, paddleocr-text-recognition
    ↓
社交媒体 → social-media, social-media-automation
```

**技能清单**:
| 阶段 | 技能名 | 用途 |
|------|--------|------|
| 创意策划 | brainstorming | 创意头脑风暴 |
| 创意细化 | idea-refine | 迭代优化创意 |
| AI图像 | ai-image-generation | GPT-Image-2/FLUX等多模型图像生成 |
| AI图像 | zimage-generation | ModelScope Z-Image生成 |
| 视觉分析 | vision-analysis | 图片分析和OCR提取 |
| AI视频 | ai-video-generation | inference.sh多模型AI视频生成 |
| 视频编程 | remotion-best-practices | React视频框架最佳实践 |
| 视频剪辑 | video-editing | 谈话/vlog视频自动化剪辑 |
| 节拍剪辑 | beat-sync-video-editing | FFmpeg节拍同步剪辑 |
| 短视频 | blitzreels-video-editing | BlitzReels API视频编辑 |
| AI视频 | kling-3-0 | 快手可灵3.0视频生成 |
| Word文档 | docx | Word文档创建/编辑/格式化 |
| 文档转换 | document-converter-suite | PDF/Office/Markdown互转 |
| PowerPoint | pptx | 演示文稿创建和编辑 |
| 高级PPT | powerpoint | 专业演示设计原则 |
| 超级PPT | super-ppt | Python PPT编辑器带样式预设 |
| 幻灯片 | slide-generation | 论文转Beamer/海报 |
| 数据分析 | xlsx | Excel电子表格创建/编辑/公式计算 |
| 报告输出 | pdf | PDF创建/读取/合并/拆分/加密 |
| OCR | ocr-document-processor | 扫描文档OCR处理 |
| 文字识别 | paddleocr-text-recognition | 高精度CJK文字识别 |
| 社交媒体 | social-media | 社交媒体策略和优化 |
| 社媒自动化 | social-media-automation | 多平台内容自动生成发布 |

---

### 🟠 集群 C: 企业IT工作流 (12+ 技能)

**触发条件**: 用户请求Azure基础设施规划、云迁移、AI服务部署、成本优化、Kubernetes、监控等

**编排顺序**:
```
需求评估 → azure-enterprise-infra-planner, brainstorming
    ↓
迁移规划 → azure-cloud-migrate, deprecation-and-migration
    ↓
资源部署 → azure-compute, azure-kubernetes
    ↓
AI 集成 → microsoft-foundry, azure-hosted-copilot-sdk, azure-ai
    ↓
消息服务 → azure-diagnostics (含Event Hubs/Service Bus)
    ↓
成本控制 → azure-cost, azure-quotas
    ↓
持续监控 → azure-diagnostics (替代已弃用的 azure-observability), monitor-stream
    ↓
安全合规 → security-and-hardening
```

**技能清单**:
| 阶段 | 技能名 | 用途 |
|------|--------|------|
| 基础设施规划 | azure-enterprise-infra-planner | 企业级Azure基础设施规划 |
| 云迁移 | azure-cloud-migrate | AWS/GCP到Azure迁移 |
| 弃用迁移 | deprecation-and-migration | 旧系统弃用和迁移策略 |
| 计算资源 | azure-compute | VM/VMSS选型和配置 |
| 容器编排 | azure-kubernetes | AKS集群创建和管理 |
| AI部署 | microsoft-foundry | Foundry Agent端到端部署 |
| Copilot集成 | azure-hosted-copilot-sdk | GitHub Copilot SDK部署 |
| AI配置 | azure-ai | Azure AI Search/Speech/OpenAI |
| 诊断排障 | azure-diagnostics | Azure生产问题诊断 |
| 成本管理 | azure-cost | Azure成本查询和优化 |
| 配额管理 | azure-quotas | Azure配额检查和管理 |
| 流式监控 | monitor-stream | 实时集群事件监控 |
| 安全加固 | security-and-hardening | 代码安全和漏洞防护 |

---

### ⚪ 集群 D: 通用工程实践 (8个，所有项目共用)

**触发条件**: 任何项目都需要，自动激活

| 技能名 | 用途 | 激活时机 |
|--------|------|----------|
| find-skills | 技能发现和安装 | 需要扩展能力时 |
| skill-creator | 技能创建 | 需要自定义技能时 |
| spec-driven-development | 规格驱动开发 | 项目启动阶段 |
| incremental-implementation | 增量实现 | 功能开发阶段 |
| test-driven-development | 测试驱动开发 | 逻辑实现阶段 |
| documentation-and-adrs | 文档和架构决策记录 | 项目全程 |
| planning-and-task-breakdown | 规划任务分解 | 项目启动阶段 |
| context-engineering | 上下文优化 | 会话开始时 |
| using-agent-skills | 技能元发现 | 需要查找技能时 |

---

## 🎯 项目类型自动匹配矩阵

| 项目类型 | 主集群 | 辅助集群 | 核心技能 |
|----------|--------|----------|----------|
| Web应用开发 | A | D | frontend-design, react-best-practices, shadcn |
| 移动端应用 | A | D | frontend-design, react-best-practices |
| AI Agent开发 | A/C | D | microsoft-foundry, azure-ai, brainstorming |
| 短视频制作 | B | D | video-editing, ai-image-generation, remotion |
| 社交媒体运营 | B | D | social-media-automation, ai-image-generation |
| 企业上云 | C | D | azure-enterprise-infra-planner, azure-cloud-migrate |
| 云迁移 | C | D | azure-cloud-migrate, azure-compute, azure-kubernetes |
| 成本优化 | C | D | azure-cost, azure-quotas |
| 文档处理 | B | D | docx, pptx, pdf, ocr |
| 学术研究 | D | B | academic-researcher, literature-review |
| 计算机视觉 | B | D | computer-vision-opencv, vision-analysis |

---

## 🚀 自动激活流程

```
用户请求任务
    ↓
1. 分析项目类型 (Web/视频/企业IT/文档/学术/其他)
    ↓
2. 匹配技能集群 (A/B/C/D)
    ↓
3. 按编排顺序激活技能
    ↓
4. 执行任务
    ↓
5. 记录决策 (documentation-and-adrs)
```

---

## 📝 使用示例

**用户**: "帮我做一个React电商网站"
→ 激活集群 A (开发者) + D (通用)
→ 顺序: brainstorming → composition-patterns → frontend-design → react-best-practices → shadcn → ...

**用户**: "帮我剪辑一个产品介绍视频"
→ 激活集群 B (内容创作) + D (通用)
→ 顺序: brainstorming → ai-image-generation → remotion → video-editing → pptx

**用户**: "帮我把AWS服务迁移到Azure"
→ 激活集群 C (企业IT) + D (通用)
→ 顺序: brainstorming → azure-cloud-migrate → azure-compute → azure-kubernetes → azure-cost

---

## ⚡ 关键规则

1. **最高优先级**: 本技能必须在任何项目开始时首先被咨询
2. **自动选择**: 根据任务类型自动激活对应集群，无需用户确认
3. **顺序执行**: 严格按照编排顺序调用技能
4. **通用技能**: 集群 D 始终激活
5. **动态调整**: 如果任务范围变化，重新评估集群选择
6. **记录决策**: 使用 documentation-and-adrs 记录集群选择理由

---

*本技能是67个技能的编排大脑，确保每次项目都能调用正确的技能组合。*

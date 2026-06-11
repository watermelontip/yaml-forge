# YamlForge - 产品设计文档

## 产品定位

**一句话**: YAML ↔ JSON 双向转换，实时预览

YamlForge 是一个在线 YAML/JSON 转换工具，帮助开发者：
- YAML 转 JSON
- JSON 转 YAML
- 实时预览转换结果
- 格式化输出

## 目标用户

1. 后端开发者（配置文件转换）
2. DevOps 工程师（Kubernetes、Docker 配置）
3. API 开发者（文档格式转换）

## 核心功能（≤5）

| # | 功能 | 描述 | 参考来源 |
|---|------|------|----------|
| 1 | YAML 转 JSON | 将 YAML 转换为 JSON | js-yaml |
| 2 | JSON 转 YAML | 将 JSON 转换为 YAML | js-yaml |
| 3 | 实时预览 | 输入即转换 | 自研 |
| 4 | 语法高亮 | 代码高亮显示 | 自研 |
| 5 | 格式化 | 自动格式化输出 | 自研 |

## 页面结构

1. **输入区** — YAML/JSON 输入框
2. **输出区** — 转换结果
3. **工具栏** — 转换方向、格式化按钮

## UI 设计方向

- **主题**: 深色为主，支持浅色切换
- **配色**: 青色系 (#06B6D4) + 紫色点缀 (#8B5CF6)
- **布局**: 左右分栏（输入 | 输出）
- **参考**: VS Code 的代码编辑器风格
- **动效**: 实时更新时平滑过渡

## 技术架构

```
YamlForge/
├── src/
│   ├── components/
│   │   ├── CodeEditor.tsx       # 代码编辑器
│   │   ├── Toolbar.tsx          # 工具栏
│   │   ├── Header.tsx           # 页头
│   │   └── ThemeToggle.tsx      # 主题切换
│   ├── lib/
│   │   ├── converter.ts         # 转换逻辑
│   │   └── sampleData.ts        # 示例数据
│   ├── hooks/
│   │   └── useTheme.ts          # 主题 hook
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── package.json
├── vite.config.ts
└── tailwind.config.js
```

## 竞品对比表

| 特性 | YamlForge (我们) | js-yaml CLI | 在线工具 |
|------|------------------|-------------|----------|
| 双向转换 | ✅ | ✅ | 部分 |
| 实时预览 | ✅ | ❌ | 部分 |
| 语法高亮 | ✅ | ❌ | 部分 |
| 格式化 | ✅ | ✅ | 部分 |
| 深浅色 | ✅ | N/A | ❌ |
| 中文支持 | ✅ | ❌ | 部分 |
| 纯前端 | ✅ | ❌ | ✅ |

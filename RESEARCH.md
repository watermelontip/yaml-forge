# YamlForge - 开源调研报告

> 调研时间: 2026-06-11

## 核心需求

开发者经常需要在 YAML 和 JSON 之间转换：
- 配置文件格式转换（Kubernetes、Docker Compose、CI/CD）
- API 文档格式转换
- 数据格式转换

## 需求证据

1. **npm trends** — `js-yaml` 每周 50M+ 下载
2. **Stack Overflow** — "YAML to JSON" 相关问题 10,000+
3. **GitHub** — js-yaml (6K+ stars)

## 竞品分析

### 1. js-yaml (GitHub 6K+ stars)
- **优势**: 功能完整，性能优秀
- **不足**: CLI 为主，无 web UI

### 2. YAML to JSON 在线工具
- **优势**: Web 端使用
- **不足**: UI 基础，功能有限

### 3. VSCode YAML 扩展
- **优势**: IDE 集成
- **不足**: 需要安装 VSCode

## 我们的差异化

1. **双向转换** — YAML ↔ JSON 互转
2. **实时预览** — 输入即转换
3. **语法高亮** — 代码高亮显示
4. **格式化** — 自动格式化输出
5. **深浅色主题** — 现代 UI 设计
6. **中文支持** — 中文界面

## 技术选型

- **框架**: React + TypeScript + Vite
- **UI**: Tailwind CSS
- **YAML 解析**: js-yaml
- **部署**: GitHub Pages

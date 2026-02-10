# 离线部署指南

本项目已改造为离线版本，可在没有互联网连接的服务器上运行。

## 已移除的网络依赖

### 1. CDN 资源
- ✅ **Tailwind CSS CDN** - 已改为本地 `tailwindcss` npm 包
- ✅ **ESM Import Map CDN** - 已移除，所有依赖通过 npm 本地管理

### 2. 外部 API
- ✅ **头像 API** (ui-avatars.com) - 已改为 SVG Data URL 本地生成
- ✅ **Google Gemini API** - 已移除配置（vite.config.ts 中置为空字符串）

## 离线部署步骤

### 第一步：准备环境
在离线服务器上安装必要的软件：
- Node.js 16+ (下载离线安装包)
- npm (通常随 Node.js 一起安装)

### 第二步：安装依赖（需要联网一次）
在有网络的机器上执行以下命令，将所有依赖打包：

```bash
npm install
npm ci --prefer-offline --no-audit
```

然后将 `node_modules` 文件夹打包（或只在离线机器上执行 `npm install`）。

### 第三步：部署到离线服务器
1. 将项目文件拷贝到离线服务器
2. 如果有 `node_modules`，直接使用；否则运行：
   ```bash
   npm install --prefer-offline --no-audit
   ```

### 第四步：运行应用

**开发模式：**
```bash
npm run dev
```
应用将运行在 `http://localhost:3100`

**生产构建：**
```bash
npm run build
npm run preview
```

## 关键文件说明

| 文件 | 说明 |
|------|------|
| `tailwind.config.js` | Tailwind CSS 本地配置 |
| `postcss.config.js` | PostCSS 配置用于处理 Tailwind |
| `index.css` | 本地样式文件（包含 Tailwind 指令） |
| `index.html` | 已移除 CDN，改为本地资源 |
| `vite.config.ts` | API KEY 已置为空（无外部 API 调用） |
| `constants.ts` | 头像改为 SVG Data URL |

## 功能说明

所有业务功能完全可用：
- ✅ 资产管理
- ✅ 文件上传/下载
- ✅ 文档分类管理
- ✅ 产品管理
- ✅ 本地数据存储（基于 Mock 数据）

> **注意**：如果需要实际的后端 API，需要自行在离线环境中部署相应的数据服务。

## 故障排查

### CSS 样式不生效
- 确保 `node_modules` 已正确安装
- 清除浏览器缓存
- 重新启动开发服务器：`npm run dev`

### 模块找不到错误
- 运行 `npm install` 重新安装依赖
- 检查 Node.js 版本是否符合要求

### 端口已被占用
- 修改 `vite.config.ts` 中的 `server.port` 配置
- 或关闭占用该端口的进程

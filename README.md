# 拾知 · 学习工作台

在本机运行的学习工具：资料搜索、双语知识卡、作业计划、Canvas 课程读取和 AI 辅助整理。初始空间为空，不包含个人资料或课程历史。

## 安装与运行

安装 Node.js 22 或以上版本，在项目目录执行：

```sh
npm install
npm start
```

打开 http://127.0.0.1:4173 。也可使用 pnpm。Windows 安装依赖后可双击“启动拾知.cmd”。

## 功能

- 资料库：编辑、搜索、Markdown 展示、TXT/MD/ChatGPT JSON 导入。
- 双语知识卡与间隔复习；作业状态、截止日期与步骤清单。
- 打印、JSON 备份和恢复。
- Canvas 只读获取课程、模块、页面、文件、公告和作业说明。
- 使用自己的 OpenAI Responses 或兼容 Chat Completions API 生成总结、双语资料、提纲与练习题。

配置和限制见 [CANVAS-AI.md](CANVAS-AI.md)。

## 隐私与限制

笔记保存于浏览器 localStorage。密钥只保留在本地服务内存，不写入文件或备份。点击 AI 整理后，选中的文字会发送给配置的服务商，可能产生费用。重启服务后需重新填写密钥。

课件仅提取文字，不支持扫描 OCR 或图像解读。AI 输出需对照原材料核验。不代提交学校作业或修改课程。

本项目需要 Node.js 后端，完整功能不能直接部署为静态 GitHub Pages。服务仅监听本机，不适合直接作为公网多人服务。

## 测试

执行 `npx playwright install chromium` 安装测试浏览器，然后执行 `npm test`。测试使用临时浏览器和模拟接口，不读取真实账号、不产生 AI 费用。截图输出至被 Git 忽略的 artifacts/。

第三方 Markdown 组件许可证见 vendor/marked-LICENSE.md。


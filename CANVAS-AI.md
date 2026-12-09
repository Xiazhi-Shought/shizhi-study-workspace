# Canvas 与 AI 配置

1. 启动并打开 http://127.0.0.1:4173/#connect 。填写学校 Canvas 的 HTTPS 域名，不含登录路径。
2. 学校允许时，在 Canvas Account → Settings → Approved Integrations 创建个人令牌，填入本地连接页。
3. 配置 AI 基础地址、模型 ID 和 API Key。选择 Responses 或 Chat Completions 兼容协议。ChatGPT 网页登录不能代替 API Key。
4. 保存连接，读取课程目录，选择课件并读取正文。可保存原文，或用 AI 整理后保存生成结果。

学校禁用令牌时需使用学校允许的授权方式；此版未实现 OAuth 登录。Canvas 请求仅为 GET，不提交作业或修改学校记录。

## 支持范围

- PDF 文字层与页号，最多 300 页；不识别扫描图像、图表和复杂版式。
- PPTX / DOCX 正文文字，幻灯片编号；不含图片、批注、备注。
- TXT / MD / HTML / CSV 按 UTF-8 读取。
- 每批最多 40 项，每文件 20 MB，每次 AI 整理最多 25 万字符。
- 长材料分段生成并保留所有结果，不保证形成一篇跨全部资料的综合长文。
- 外部 LTI、视频、音频不自动读取。未能读取的内容会显示原因。

## 数据和安全

密钥只保留于本地服务内存，重启后需重新填写，更换地址会清除对应密钥。已保存笔记保留于浏览器。请定期备份，但不要把私人备份、截图、课件和令牌提交至 Git。

点击 AI 整理会发送已读取文字给配置的服务商，可能计费。取消后已发出的请求仍可能计费。Responses 使用 store:false，不替代服务商数据政策。

服务校验 Host、Origin 和本地会话。令牌只发送至指定 Canvas 域名，跨域下载不携带令牌。远端必须为公开 HTTPS 地址。请求使用应用 User-Agent，区分 HTML 网关 403、API 权限 403 和令牌 401。

官方文档：https://developerdocs.instructure.com/services/canvas

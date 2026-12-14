# 私有试用与部署

## 先试用：GitHub Codespaces

入口：https://codespaces.new/miles-studio/EE_COMwebsite/tree/design/ee-commons-v04

这是**创建或打开开发预览环境的入口**，不是已经部署的网站地址。仓库无需公开，也无需先买域名或注册另一个托管账号。

1. 使用有仓库权限的 `miles-studio` 登录，确认分支 `design/ee-commons-v04`，选择最小可用机器规格，点击 Create codespace。
2. 配置会自动运行检查、构建并启动 4173 端口。点击弹出的 Open in Browser；或在底部 Ports 面板找到 4173，点击地球图标。
3. 保持 Port Visibility 为 **Private**。浏览器登录相同 GitHub 账号后访问生成的 HTTPS 地址，即可试用搜索、筛选和跨页导航。

网址在环境创建后由 GitHub 生成，形式为 `https://<codespace-name>-4173.app.github.dev`。以 Ports 面板显示的实际地址为准，不要把示例当成真实网址。

若没有自动启动，在终端执行 `node scripts/start-preview.mjs`。修改内容后重新执行该命令会重建页面；修改服务器本身时，需要先停止旧进程再启动。

这不是永久在线托管。停止、闲置休眠或删除 Codespace 后，预览会停止；下次从 GitHub Codespaces 恢复。试用完主动停止，避免占用计算额度；保留环境仍占用存储。额度与付费状态以账户 Billing 页面为准。不要为了此预览开通付费超额。

## 后续托管：Vercel

仓库已提供 `vercel.json`，但**配置文件并不等于已经部署**。

- 将 Vercel 连接到 `miles-studio/EE_COMwebsite`，只授权此仓库。
- 使用包含本次代码的 `design/ee-commons-v04` 分支，而非目前只有 README 的 main。
- Framework Preset: Other；Build Command: `npm run check && npm test && npm run build`；Output Directory: `dist`；无依赖安装。
- 在托管平台的 Deployment Protection 中启用 Vercel Authentication，确认对目标预览地址生效，再用于私有试用。需要时选择覆盖全部部署的保护范围。不要开通付费功能。
- 检查未登录窗口是否被拦截；使用自己的授权账号检查页面可访问、深层页面可刷新、404 正确、搜索和主题切换正常。

`public: false` 只针对源码/日志公开设置，不保护网站访问。`noindex` 和 robots.txt 也不是鉴权。不要用前端 JavaScript 密码框充当访问控制。

网站部署只上传 `dist/`，不上传 Git 历史、源码根目录、用户信息、秘钥或原账号资源。当前未配置任何付款或表单收集服务。

## 官方参考

- https://docs.github.com/en/codespaces/setting-up-your-project-for-codespaces/setting-up-your-repository/facilitating-quick-creation-and-resumption-of-codespaces
- https://docs.github.com/en/codespaces/developing-in-a-codespace/forwarding-ports-in-your-codespace
- https://docs.github.com/en/billing/concepts/product-billing/github-codespaces
- https://vercel.com/docs/project-configuration/vercel-json
- https://vercel.com/docs/deployment-protection

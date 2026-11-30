# zpi patches

zpi 对上游的修改以 `patches/*.patch` 为唯一补丁清单，按文件名顺序应用。补丁只包含品牌、可执行文件和遥测相关修改；补丁管理脚本不属于上游补丁。

## 应用与检查

在干净的上游工作树中运行：

```bash
./scripts/zpi-patches.sh apply
./scripts/zpi-patches.sh check
npm run build
```

重复执行 `apply` 不会重复修改文件。`reverse` 可在需要回到上游源码时撤销全部补丁：

```bash
./scripts/zpi-patches.sh reverse
```

## 同步上游

1. 保证工作树干净，并确认补丁尚未应用；若已应用，先执行 `reverse`。
2. 获取并合并或变基到目标上游提交。
3. 执行 `./scripts/zpi-patches.sh apply`。若上游改动了相同位置，解决冲突后重新生成对应补丁。
4. 执行 `npm run check` 以及相关测试。

建议保留远程 `upstream` 指向 `https://github.com/earendil-works/pi`，`origin` 指向 zpi fork。

## 当前补丁约定

- 命令、启动页、终端标题和发布归档使用 `zpi`。
- 全局及项目配置目录继续使用 `.pi`，`PI_CODING_AGENT_DIR` 等配置环境变量保持兼容。
- 内部 npm 包名和扩展 API 保持上游名称，避免破坏已有扩展。
- 上游已移除安装/更新遥测（`enableInstallTelemetry`、`telemetry.ts`、`PI_TELEMETRY`），补丁不再包含这部分。
- provider attribution 在 `src/core/client-identity.ts` 中固定为 `null`，请求不再以 pi 的 CLI agent 身份标识；MCP 登录因上游已识别“被改名的构建”而默认使用动态注册。
- 上游测试中写死 pi 自身名称的用例跟随补丁改为 zpi（启动对话框状态、会话文件错误、`remove` 提示、package bin、MCP 客户端注册）。

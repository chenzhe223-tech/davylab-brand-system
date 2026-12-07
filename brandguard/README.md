# BrandGuard V2.0（可选）
Node.js 18+；零外部依赖、零联网、不会自动修改项目。
```sh
node brandguard/test.mjs
node brandguard/cli.mjs brandguard/example.json brandguard/example-evidence.txt
```
使用 JSON 声明与可选实际产物文本（UTF-8）；示例数据仅用于测试，不代表实际产品验收。退出码 0：声明与文本 PASS 或排除 SKIP；1：FAIL；2：NOT VERIFIED。已有应用需声明保留计划；明确批准的历史前缀才可使用 explicit_prefix_approval=true。仅检查声明和文本，不证明截图、视觉层级、功能、部署或安装；实际核验独立记录。排除任务不会读取证据文件。

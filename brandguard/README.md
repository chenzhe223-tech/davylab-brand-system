# BrandGuard · 当前 A/B（可选）
Node.js 18+；零外部依赖、零联网、不会自动修改项目。
```sh
node brandguard/test.mjs
node brandguard/cli.mjs brandguard/example.json brandguard/example-evidence.txt
```
使用 JSON 声明与可选实际产物文本（UTF-8）；示例数据仅用于测试，不代表实际产品验收。退出码 0：声明与文本 PASS 或排除 SKIP；1：FAIL；2：NOT VERIFIED。已有应用需声明保留计划；明确批准的历史前缀才可使用 explicit_prefix_approval=true。仅检查声明和文本，不证明截图、视觉层级、功能、部署或安装；实际核验独立记录。排除任务不会读取证据文件。

## 编号与署名工具
node test.mjs 运行规则测试。node issue.mjs ATLAS 题目 01.png 02.png 按输入顺序为一组 PNG 生成本地编号与清单。AI、BUSINESS、MARKETS、ATLAS、CITY、JOURNEY、BUILD 分开递增。以 DL_REGISTRY 指定统一持久目录，在同一文件系统内独占创建；不得将不同机器的独立计数当作全局序号。不自动写入图像。检查仅覆盖 PNG 文件头尺寸与相同字节，语义、版权、文字、遮挡、真实来源均需另行审查。
在个人产品页脚引入 endorse.mjs 后调用 endorse(footerElement,'personal-product')。已有署名跳过，默认链接官网。需按项目实际入口接入，不能由产品清单推断已部署。

仓库维护时运行 `node brandguard/verify-current.mjs`：校验当前索引、A/B 原件、协议一致性及已停用路径。校验结果只证明本地工作树，不证明部署。普通创作不强制执行此命令。

# my-cli-tool

一个基于 **Node.js + TypeScript** 的命令行工具，使用 [Commander](https://github.com/tj/commander.js) 解析命令。

## 环境要求

- Node.js >= 18

## 安装

```bash
# 克隆仓库
git clone https://github.com/zhuangliyemen/my-cli-tool.git
cd my-cli-tool

# 安装依赖
npm install
```

## 开发运行

```bash
# 直接用 tsx 运行（无需编译）
npm run dev -- hello world

# 编译到 dist/
npm run build

# 运行编译产物
npm start -- hello world
```

## 命令示例

```bash
# 基础问候
my-cli-tool hello world
# => Hello, world!

# 大写输出
my-cli-tool hello world --upper
# => HELLO, WORLD!

# 查看帮助
my-cli-tool --help

# 查看版本
my-cli-tool --version
```

## 项目结构

```
src/
├── index.ts              # 入口，注册命令
├── version.ts            # 版本号
└── commands/
    └── hello.ts          # hello 示例命令
```

## 许可证

MIT

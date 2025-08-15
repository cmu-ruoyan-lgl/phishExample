# Phish Example - 区块链钓鱼攻击安全教育演示

## 项目概述

本项目是一个区块链安全教育演示项目，展示了钓鱼攻击的基本原理和防范方法。**本项目仅用于教育目的，不涉及真实资产，请在测试网络上运行。**

## ⚠️ 重要声明

- 本项目的智能合约仅用于区块链安全教育
- 所有操作都在Sepolia测试网上进行
- 不涉及真实资金或资产
- 请勿在主网或任何生产环境中使用

## 项目结构

```
phishExample/
├── contracts/          # 智能合约
│   └── DepositScam.sol # 钓鱼合约示例
├── script/             # 部署脚本
│   └── Deploy.s.sol   # 合约部署脚本
├── test/               # 测试文件
│   └── DepositScam.t.sol # 合约测试
├── app/                # Next.js前端应用
├── components/         # React组件
├── lib/                # 工具库
├── foundry.toml        # Foundry配置
├── package.json        # 前端依赖
└── README.md           # 项目说明
```

## 技术栈

### 后端 (智能合约)
- **Solidity**: 智能合约开发语言
- **Foundry**: 智能合约开发框架
- **Ethereum**: 区块链平台

### 前端 (Web应用)
- **Next.js 15**: React框架
- **TypeScript**: 类型安全的JavaScript
- **Tailwind CSS**: 样式框架
- **RainbowKit**: 钱包连接
- **Wagmi**: React Hooks for Ethereum
- **Viem**: 以太坊客户端

## 快速开始

### 1. 环境要求

- Node.js 18+
- Foundry (forge, cast, anvil)
- Git

### 2. 安装依赖

```bash
# 安装前端依赖
npm install

# 安装Foundry (如果未安装)
curl -L https://foundry.paradigm.xyz | bash
foundryup
```

### 3. 环境配置

```bash
# 复制环境变量文件
cp env.example .env

# 编辑环境变量
# 添加你的Infura项目ID和私钥
```

### 4. 编译合约

```bash
# 编译智能合约
forge build
```

### 5. 运行测试

```bash
# 运行所有测试
forge test

# 运行特定测试
forge test --match-test testDeposit
```

### 6. 部署合约

```bash
# 设置环境变量
export PRIVATE_KEY=your_private_key_here

# 部署到Sepolia测试网
forge script script/Deploy.s.sol:DeployScript --rpc-url $SEPOLIA_RPC_URL --broadcast --verify
```

### 7. 启动前端

```bash
# 开发模式
npm run dev

# 构建生产版本
npm run build
npm start
```

## 钓鱼攻击原理演示

### 1. 合约功能

- **存款功能**: 用户可以向合约发送ETH
- **资金锁定**: 用户无法提取已存入的资金
- **所有者提取**: 只有合约所有者可以提取所有资金

### 2. 攻击流程

1. 攻击者部署钓鱼合约
2. 创建虚假的DeFi界面
3. 诱导用户连接钱包并"存款"
4. 用户资金被锁定在合约中
5. 攻击者提取所有资金

### 3. 防范方法

- 验证合约地址和代码
- 检查合约权限设置
- 使用知名钱包和DApp
- 小额测试交易
- 多签名钱包

## 测试网络配置

### Sepolia测试网

- **Chain ID**: 11155111
- **RPC URL**: https://sepolia.infura.io/v3/YOUR_PROJECT_ID
- **Explorer**: https://sepolia.etherscan.io
- **Faucet**: https://sepoliafaucet.com

## 开发命令

```bash
# Foundry命令
forge build          # 编译合约
forge test           # 运行测试
forge script         # 运行脚本
forge verify         # 验证合约

# Next.js命令
npm run dev          # 开发服务器
npm run build        # 构建应用
npm run start        # 启动生产服务器
npm run lint         # 代码检查
```

## 贡献指南

1. Fork项目
2. 创建功能分支
3. 提交更改
4. 推送到分支
5. 创建Pull Request

## 许可证

MIT License - 详见 [LICENSE](LICENSE) 文件

## 免责声明

本项目仅用于教育和研究目的。使用者应自行承担使用风险，开发者不对任何损失负责。请遵守当地法律法规，不要用于非法活动。

## 联系方式

如有问题或建议，请通过以下方式联系：

- 创建Issue
- 提交Pull Request
- 发送邮件

---

**记住：永远不要在不信任的合约中存入真实资金！**

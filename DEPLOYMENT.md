# 部署指南

## 前置要求

1. **Node.js 18+** - 前端开发环境
2. **Foundry** - 智能合约开发框架
3. **Sepolia测试网ETH** - 用于支付gas费用
4. **Infura账户** - 获取RPC端点

## 安装Foundry

```bash
# 安装Foundry
curl -L https://foundry.paradigm.xyz | bash
foundryup

# 验证安装
forge --version
cast --version
anvil --version
```

## 环境配置

1. 复制环境变量文件：
```bash
cp env.example .env
```

2. 编辑 `.env` 文件，添加以下配置：
```bash
# 你的私钥（用于部署合约）
PRIVATE_KEY=your_private_key_here

# Infura项目ID
NEXT_PUBLIC_RPC_URL=https://sepolia.infura.io/v3/YOUR_INFURA_PROJECT_ID

# WalletConnect项目ID（可选）
NEXT_PUBLIC_WALLET_CONNECT_PROJECT_ID=your_wallet_connect_project_id
```

## 部署智能合约

### 1. 编译合约

```bash
# 编译所有合约
forge build

# 验证编译成功
ls out/
```

### 2. 部署到Sepolia测试网

```bash
# 设置环境变量
export PRIVATE_KEY=your_private_key_here
export SEPOLIA_RPC_URL=https://sepolia.infura.io/v3/YOUR_INFURA_PROJECT_ID

# 部署合约
forge script script/Deploy.s.sol:DeployScript \
  --rpc-url $SEPOLIA_RPC_URL \
  --broadcast \
  --verify \
  --etherscan-api-key YOUR_ETHERSCAN_API_KEY
```

### 3. 记录合约地址

部署成功后，记录输出的合约地址，并添加到 `.env` 文件：

```bash
NEXT_PUBLIC_CONTRACT_ADDRESS=0x... # 部署后的合约地址
```

## 启动前端应用

### 1. 安装依赖

```bash
npm install
```

### 2. 启动开发服务器

```bash
npm run dev
```

应用将在 `http://localhost:3000` 启动。

### 3. 构建生产版本

```bash
npm run build
npm start
```

## 测试智能合约

### 1. 运行单元测试

```bash
# 运行所有测试
forge test

# 运行特定测试
forge test --match-test testDeposit

# 运行测试并显示详细日志
forge test -vvv
```

### 2. 本地测试网络

```bash
# 启动本地测试网络
anvil

# 在另一个终端中运行测试
forge test --fork-url http://localhost:8545
```

## 验证合约

### 1. 在Etherscan上验证

```bash
# 使用Foundry验证
forge verify-contract \
  DEPLOYED_CONTRACT_ADDRESS \
  contracts/DepositScam.sol:DepositScam \
  --chain-id 11155111 \
  --etherscan-api-key YOUR_ETHERSCAN_API_KEY
```

### 2. 手动验证

1. 访问 [Sepolia Etherscan](https://sepolia.etherscan.io)
2. 搜索你的合约地址
3. 点击 "Contract" 标签
4. 点击 "Verify and Publish"
5. 选择编译器版本和优化设置
6. 粘贴合约代码并验证

## 故障排除

### 常见问题

1. **编译错误**
   - 检查Solidity版本兼容性
   - 确保所有依赖已安装

2. **部署失败**
   - 检查私钥和RPC URL
   - 确保账户有足够的ETH支付gas费用
   - 检查网络连接

3. **前端错误**
   - 检查环境变量配置
   - 确保合约地址正确
   - 检查钱包连接状态

### 获取Sepolia测试ETH

- [Sepolia Faucet](https://sepoliafaucet.com/)
- [Infura Faucet](https://www.infura.io/faucet/sepolia)
- [Alchemy Faucet](https://sepoliafaucet.com/)

## 安全注意事项

⚠️ **重要提醒**

- 本项目仅用于教育目的
- 请勿在主网使用
- 不要使用包含真实资产的私钥
- 在测试网络上进行所有操作
- 定期清理测试账户

## 下一步

部署完成后，你可以：

1. 测试钓鱼攻击演示
2. 学习防范方法
3. 修改合约代码进行实验
4. 贡献改进建议

## 支持

如果遇到问题，请：

1. 检查本文档
2. 查看项目README
3. 提交Issue
4. 联系项目维护者

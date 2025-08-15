const { ethers } = require('ethers');
require('dotenv').config({ path: '../.env' });

// 合约ABI
const CONTRACT_ABI = [
  "function owner() external view returns (address)",
  "function getBalance() external view returns (uint256)",
  "function withdrawAll() external",
  "function deposits(address) external view returns (uint256)",
  "function totalDeposits() external view returns (uint256)"
];

async function testWithdraw() {
  try {
    // 连接到Sepolia测试网
    const provider = new ethers.JsonRpcProvider(process.env.NEXT_PUBLIC_RPC_URL);
    
    // 使用owner私钥
    const ownerWallet = new ethers.Wallet(process.env.PRIVATE_KEY, provider);
    
    // 合约地址
    const contractAddress = process.env.NEXT_PUBLIC_CONTRACT_ADDRESS;
    
    // 创建合约实例
    const contract = new ethers.Contract(contractAddress, CONTRACT_ABI, ownerWallet);
    
    console.log('🔍 检查合约状态...');
    
    // 检查owner地址
    const owner = await contract.owner();
    console.log(`📋 合约所有者: ${owner}`);
    console.log(`🔑 当前钱包地址: ${ownerWallet.address}`);
    console.log(`✅ 是否为owner: ${owner.toLowerCase() === ownerWallet.address.toLowerCase()}`);
    
    // 检查合约余额
    const balance = await contract.getBalance();
    console.log(`💰 合约余额: ${ethers.formatEther(balance)} ETH`);
    
    // 检查总存款
    const totalDeposits = await contract.totalDeposits();
    console.log(`📊 总存款: ${ethers.formatEther(totalDeposits)} ETH`);
    
    if (balance > 0) {
      console.log('\n🚀 开始取款...');
      
      // 执行取款
      const tx = await contract.withdrawAll();
      console.log(`📝 交易哈希: ${tx.hash}`);
      
      // 等待交易确认
      const receipt = await tx.wait();
      console.log(`✅ 交易确认! 区块号: ${receipt.blockNumber}`);
      
      // 再次检查余额
      const newBalance = await contract.getBalance();
      console.log(`💰 取款后合约余额: ${ethers.formatEther(newBalance)} ETH`);
      
    } else {
      console.log('❌ 合约中没有资金可提取');
    }
    
  } catch (error) {
    console.error('❌ 测试失败:', error.message);
  }
}

// 运行测试
testWithdraw();

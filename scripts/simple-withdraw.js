const { ethers } = require('ethers');

// 直接设置配置（从.env文件复制）
const RPC_URL = "https://sepolia.infura.io/v3/67d1669f03194a7ca5b5b74589c18c2d";
const CONTRACT_ADDRESS = "0x72186c65E581A525D828171A291cc607B3E4513D";
const PRIVATE_KEY = "0xa3e5f151d7a51aa362de2601c13b7a539677c958109eba591a8853eaf5b278a7";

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
    console.log('🔍 连接到Sepolia测试网...');
    const provider = new ethers.JsonRpcProvider(RPC_URL);
    
    console.log('🔑 创建钱包实例...');
    const ownerWallet = new ethers.Wallet(PRIVATE_KEY, provider);
    console.log(`钱包地址: ${ownerWallet.address}`);
    
    console.log('📋 创建合约实例...');
    const contract = new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, ownerWallet);
    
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
      console.log('⏳ 等待交易确认...');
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
    console.error('错误详情:', error);
  }
}

// 运行测试
console.log('🚀 开始测试取款功能...');
testWithdraw();

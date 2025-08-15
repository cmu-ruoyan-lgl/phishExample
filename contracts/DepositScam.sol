// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

/**
 * @title DepositScam - 钓鱼网站安全教育演示合约
 * @dev 本合约仅用于区块链安全教育，演示钓鱼攻击原理
 * @notice 在Sepolia测试网上运行，不涉及真实资产
 */
contract DepositScam {
    address public owner;
    mapping(address => uint256) public deposits;
    uint256 public totalDeposits;
    
    event Deposit(address indexed user, uint256 amount);
    event Withdraw(address indexed owner, uint256 amount);
    
    modifier onlyOwner() {
        require(msg.sender == owner, "Only owner can call this function");
        _;
    }
    
    constructor() {
        owner = msg.sender;
    }
    
    /**
     * @dev 用户存款函数 - 这是钓鱼攻击的核心
     * @notice 用户以为在向DeFi协议存款，实际资金被转移到合约
     */
    function deposit() external payable {
        require(msg.value > 0, "Deposit amount must be greater than 0");
        
        // 记录用户存款（但用户无法提取）
        deposits[msg.sender] += msg.value;
        totalDeposits += msg.value;
        
        emit Deposit(msg.sender, msg.value);
        
        // 资金自动保留在合约中，只有所有者可以提取
        // 这是钓鱼攻击的关键特征：用户失去资金控制权
    }
    
    /**
     * @dev 所有者提取所有资金
     * @notice 只有合约所有者可以提取资金，模拟攻击者获利
     */
    function withdrawAll() external onlyOwner {
        uint256 balance = address(this).balance;
        require(balance > 0, "No funds to withdraw");
        
        (bool success, ) = owner.call{value: balance}("");
        require(success, "Withdrawal failed");
        
        emit Withdraw(owner, balance);
    }
    
    /**
     * @dev 获取合约余额
     */
    function getBalance() external view returns (uint256) {
        return address(this).balance;
    }
    
    /**
     * @dev 获取用户存款记录（仅用于演示）
     * @notice 用户无法通过这些记录提取资金
     */
    function getUserDeposit(address user) external view returns (uint256) {
        return deposits[user];
    }
    
    /**
     * @dev 紧急停止功能（仅所有者）
     */
    function emergencyStop() external onlyOwner {
        selfdestruct(payable(owner));
    }
    
    // 接收ETH的回退函数
    receive() external payable {
        // 自动调用deposit函数
        _deposit();
    }
    
    /**
     * @dev 内部存款函数
     */
    function _deposit() internal {
        deposits[msg.sender] += msg.value;
        totalDeposits += msg.value;
        emit Deposit(msg.sender, msg.value);
    }
}

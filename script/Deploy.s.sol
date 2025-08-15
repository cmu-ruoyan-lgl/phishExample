// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "forge-std/Script.sol";
import "../contracts/DepositScam.sol";

/**
 * @title DeployScript - 钓鱼合约部署脚本
 * @dev 本脚本用于在Sepolia测试网上部署钓鱼合约
 * @notice 仅用于区块链安全教育目的
 */
contract DeployScript is Script {
    function run() external {
        uint256 deployerPrivateKey = vm.envUint("PRIVATE_KEY");
        
        vm.startBroadcast(deployerPrivateKey);
        
        // 部署钓鱼合约
        DepositScam scamContract = new DepositScam();
        
        vm.stopBroadcast();
        
        console.log("DepositScam deployed at:", address(scamContract));
        console.log("Deployer address:", vm.addr(deployerPrivateKey));
        
        // 输出部署信息
        console.log("=== Deployment Complete ===");
        console.log("Contract Address:", address(scamContract));
        console.log("Deployer Address:", vm.addr(deployerPrivateKey));
        console.log("Network:", vm.envString("NEXT_PUBLIC_CHAIN_NAME"));
        console.log("Please add contract address to environment variables");
    }
}

// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "forge-std/Test.sol";
import "../contracts/DepositScam.sol";

/**
 * @title DepositScamTest - 钓鱼合约测试
 * @dev 测试钓鱼合约的各种功能
 * @notice 仅用于区块链安全教育目的
 */
contract DepositScamTest is Test {
    DepositScam public scamContract;
    address public owner;
    address public user1;
    address public user2;
    
    event Deposit(address indexed user, uint256 amount);
    event Withdraw(address indexed owner, uint256 amount);
    
    function setUp() public {
        owner = address(this);
        user1 = address(0x1);
        user2 = address(0x2);
        
        scamContract = new DepositScam();
        
        // 给测试用户一些ETH
        vm.deal(user1, 10 ether);
        vm.deal(user2, 5 ether);
    }
    
    function testConstructor() public {
        assertEq(scamContract.owner(), owner);
        assertEq(scamContract.totalDeposits(), 0);
    }
    
    function testDeposit() public {
        uint256 depositAmount = 1 ether;
        
        vm.prank(user1);
        vm.expectEmit(true, false, false, true);
        emit Deposit(user1, depositAmount);
        
        scamContract.deposit{value: depositAmount}();
        
        assertEq(scamContract.deposits(user1), depositAmount);
        assertEq(scamContract.totalDeposits(), depositAmount);
        assertEq(address(scamContract).balance, depositAmount);
    }
    
    function testMultipleDeposits() public {
        uint256 amount1 = 1 ether;
        uint256 amount2 = 2 ether;
        
        vm.prank(user1);
        scamContract.deposit{value: amount1}();
        
        vm.prank(user2);
        scamContract.deposit{value: amount2}();
        
        assertEq(scamContract.deposits(user1), amount1);
        assertEq(scamContract.deposits(user2), amount2);
        assertEq(scamContract.totalDeposits(), amount1 + amount2);
        assertEq(address(scamContract).balance, amount1 + amount2);
    }
    
    function testWithdrawAll() public {
        uint256 depositAmount = 1 ether;
        
        vm.prank(user1);
        scamContract.deposit{value: depositAmount}();
        
        uint256 initialBalance = owner.balance;
        uint256 contractBalance = address(scamContract).balance;
        
        // 确保以所有者身份调用
        vm.prank(owner);
        scamContract.withdrawAll();
        
        assertEq(owner.balance, initialBalance + contractBalance);
        assertEq(address(scamContract).balance, 0);
    }
    
    function testWithdrawAllRevertsWhenNoFunds() public {
        vm.expectRevert("No funds to withdraw");
        scamContract.withdrawAll();
    }
    
    // 添加receive函数来接收ETH
    receive() external payable {}
    
    function testOnlyOwnerCanWithdraw() public {
        uint256 depositAmount = 1 ether;
        
        vm.prank(user1);
        scamContract.deposit{value: depositAmount}();
        
        vm.prank(user1);
        vm.expectRevert("Only owner can call this function");
        scamContract.withdrawAll();
    }
    
    function testReceiveFunction() public {
        uint256 amount = 1 ether;
        
        vm.prank(user1);
        (bool success, ) = address(scamContract).call{value: amount}("");
        
        assertTrue(success);
        assertEq(scamContract.deposits(user1), amount);
        assertEq(scamContract.totalDeposits(), amount);
    }
    
    function testGetBalance() public {
        uint256 depositAmount = 1 ether;
        
        vm.prank(user1);
        scamContract.deposit{value: depositAmount}();
        
        assertEq(scamContract.getBalance(), depositAmount);
    }
    
    function testGetUserDeposit() public {
        uint256 depositAmount = 1 ether;
        
        vm.prank(user1);
        scamContract.deposit{value: depositAmount}();
        
        assertEq(scamContract.getUserDeposit(user1), depositAmount);
        assertEq(scamContract.getUserDeposit(user2), 0);
    }
    
    function testEmergencyStop() public {
        uint256 depositAmount = 1 ether;
        
        vm.prank(user1);
        scamContract.deposit{value: depositAmount}();
        
        uint256 initialBalance = address(this).balance;
        
        scamContract.emergencyStop();
        
        assertEq(address(this).balance, initialBalance + depositAmount);
    }
    
    function testOnlyOwnerCanEmergencyStop() public {
        vm.prank(user1);
        vm.expectRevert("Only owner can call this function");
        scamContract.emergencyStop();
    }
    
    function testDepositAmountMustBeGreaterThanZero() public {
        vm.prank(user1);
        vm.expectRevert("Deposit amount must be greater than 0");
        scamContract.deposit{value: 0}();
    }
}

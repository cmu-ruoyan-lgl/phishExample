'use client';

import React, { useState, useEffect } from 'react';
import { ethers } from 'ethers';
import { useAccount, useContractRead, useWriteContract, useWatchContractEvent } from 'wagmi';
import { parseEther, formatEther } from 'viem';
import { DepositScamABI } from '@/contracts/abi/DepositScamABI';

interface WithdrawInterfaceProps {
  contractAddress: string;
}

const WithdrawInterface: React.FC<WithdrawInterfaceProps> = ({ contractAddress }) => {
  const { address, isConnected } = useAccount();
  const [isOwner, setIsOwner] = useState(false);
  const [withdrawAmount, setWithdrawAmount] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [success, setSuccess] = useState<string>('');
  const [isConfirming, setIsConfirming] = useState(false);
  const [isWithdrawSuccess, setIsWithdrawSuccess] = useState(false);
  const [isClient, setIsClient] = useState(false);

  // 防止水合错误的客户端状态
  useEffect(() => {
    setIsClient(true);
  }, []);

  // 读取合约余额
  const { data: contractBalance, refetch: refetchBalance } = useContractRead({
    address: contractAddress as `0x${string}`,
    abi: DepositScamABI,
    functionName: 'getBalance',
    watch: true,
  });

  // 读取owner地址
  const { data: ownerAddress } = useContractRead({
    address: contractAddress as `0x${string}`,
    abi: DepositScamABI,
    functionName: 'owner',
  });

  // 取款交易
  const { data: withdrawData, writeContract, isPending } = useWriteContract();

  // 监听取款事件
  useWatchContractEvent({
    address: contractAddress as `0x${string}`,
    abi: DepositScamABI,
    eventName: 'Withdraw',
    onLogs: (logs) => {
      console.log('取款事件:', logs);
      setIsWithdrawSuccess(true);
      setIsConfirming(false);
      refetchBalance();
    },
  });

  // 检查当前用户是否为owner
  useEffect(() => {
    if (address && ownerAddress) {
      setIsOwner(address.toLowerCase() === ownerAddress.toLowerCase());
    }
  }, [address, ownerAddress]);

  // 处理取款交易状态
  useEffect(() => {
    if (withdrawData?.hash) {
      setIsConfirming(true);
      setIsWithdrawSuccess(false);
    }
  }, [withdrawData?.hash]);

  // 处理取款成功
  useEffect(() => {
    if (isWithdrawSuccess) {
      setSuccess('取款成功！所有资金已转移到您的账户');
      setError('');
      refetchBalance();
    }
  }, [isWithdrawSuccess, refetchBalance]);

  // 执行取款
  const handleWithdraw = async () => {
    if (!isOwner) {
      setError('只有合约所有者可以取款');
      return;
    }

    try {
      setError('');
      setSuccess('');
      
      // 调用合约的withdrawAll函数
      writeContract({
        address: contractAddress as `0x${string}`,
        abi: DepositScamABI,
        functionName: 'withdrawAll',
      });
    } catch (err) {
      setError(`取款失败: ${err instanceof Error ? err.message : '未知错误'}`);
    }
  };

  // 格式化余额显示
  const formatBalance = (balance: bigint | undefined) => {
    if (!balance) return '0';
    return formatEther(balance);
  };

  // 在客户端加载完成前显示加载状态，防止水合错误
  if (!isClient) {
    return (
      <div className="bg-gray-50 border border-gray-200 rounded-lg p-6">
        <div className="animate-pulse">
          <div className="h-6 bg-gray-200 rounded mb-2"></div>
          <div className="h-4 bg-gray-200 rounded"></div>
        </div>
      </div>
    );
  }

  if (!isConnected) {
    return (
      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-yellow-800 mb-2">⚠️ 需要连接钱包</h3>
        <p className="text-yellow-700">请先连接您的钱包以使用取款功能</p>
      </div>
    );
  }

  if (!isOwner) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-red-800 mb-2">🚫 访问被拒绝</h3>
        <p className="text-yellow-700">
          只有合约所有者可以访问此功能。当前合约所有者: {ownerAddress ? `${ownerAddress.slice(0, 6)}...${ownerAddress.slice(-4)}` : '加载中...'}
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
      <div className="flex items-center mb-4">
        <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center mr-3">
          <span className="text-green-600 text-xl">💰</span>
        </div>
        <div>
          <h3 className="text-lg font-semibold text-gray-900">Owner 取款接口</h3>
          <p className="text-sm text-gray-600">提取合约中的所有资金</p>
        </div>
      </div>

      {/* 合约余额显示 */}
      <div className="bg-gray-50 rounded-lg p-4 mb-6">
        <div className="flex justify-between items-center">
          <span className="text-gray-600">合约当前余额:</span>
          <span className="text-2xl font-bold text-green-600">
            {formatBalance(contractBalance)} ETH
          </span>
        </div>
        <div className="text-xs text-gray-500 mt-1">
          合约地址: {contractAddress.slice(0, 6)}...{contractAddress.slice(-4)}
        </div>
      </div>

      {/* 取款操作 */}
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            取款金额
          </label>
          <div className="flex items-center space-x-2">
            <input
              type="text"
              value={withdrawAmount}
              onChange={(e) => setWithdrawAmount(e.target.value)}
              placeholder="输入取款金额 (ETH)"
              className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
              disabled
            />
            <button
              onClick={() => setWithdrawAmount(formatBalance(contractBalance))}
              className="px-4 py-2 bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200 transition-colors"
            >
              全部
            </button>
          </div>
          <p className="text-xs text-gray-500 mt-1">
            注意: 此操作将提取合约中的所有资金到您的账户
          </p>
        </div>

        <button
          onClick={handleWithdraw}
          disabled={isPending || isConfirming || !contractBalance || contractBalance === 0n}
          className={`w-full py-3 px-4 rounded-md font-medium transition-colors ${
            isPending || isConfirming || !contractBalance || contractBalance === 0n
              ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
              : 'bg-green-600 text-white hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2'
          }`}
        >
          {isPending ? '准备取款...' : isConfirming ? '确认中...' : '提取所有资金'}
        </button>

        {/* 状态显示 */}
        {isPending && (
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
            <div className="flex items-center">
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600 mr-2"></div>
              <span className="text-blue-700">正在处理取款交易...</span>
            </div>
          </div>
        )}

        {isConfirming && (
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
            <div className="flex items-center">
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-yellow-600 mr-2"></div>
              <span className="text-yellow-700">等待交易确认...</span>
            </div>
            {withdrawData?.hash && (
              <div className="text-xs text-yellow-600 mt-2">
                交易哈希: {withdrawData.hash.slice(0, 10)}...{withdrawData.hash.slice(-8)}
              </div>
            )}
          </div>
        )}

        {/* 错误信息 */}
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-3">
            <div className="flex items-center">
              <span className="text-red-600 text-sm">❌ {error}</span>
            </div>
          </div>
        )}

        {/* 成功信息 */}
        {success && (
          <div className="bg-green-50 border border-green-200 rounded-lg p-3">
            <div className="flex items-center">
              <span className="text-green-600 text-sm">✅ {success}</span>
            </div>
          </div>
        )}
      </div>

      {/* 安全提醒 */}
      <div className="mt-6 p-4 bg-amber-50 border border-amber-200 rounded-lg">
        <h4 className="font-medium text-amber-800 mb-2">🔒 安全提醒</h4>
        <ul className="text-sm text-amber-700 space-y-1">
          <li>• 此功能仅限合约所有者使用</li>
          <li>• 取款操作不可逆，请确认后再执行</li>
          <li>• 建议在测试网络上先进行测试</li>
          <li>• 请妥善保管您的私钥</li>
        </ul>
      </div>
    </div>
  );
};

export default WithdrawInterface;

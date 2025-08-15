/**
 * 钱包配置管理
 * 用于管理不同环境下的钱包扩展设置和错误处理
 */

export interface WalletConfig {
  // 是否启用钱包扩展错误处理
  enableErrorHandling: boolean;
  // 是否显示钱包扩展错误日志
  showErrorLogs: boolean;
  // 最大错误日志数量
  maxErrorLogs: number;
  // 钱包扩展检查间隔（毫秒）
  checkInterval: number;
  // 支持的钱包类型
  supportedWallets: string[];
  // 是否在开发模式下显示详细日志
  verboseLogging: boolean;
}

// 开发环境配置
const devConfig: WalletConfig = {
  enableErrorHandling: true,
  showErrorLogs: true,
  maxErrorLogs: 10,
  checkInterval: 30000, // 30秒
  supportedWallets: ['ethereum'],
  verboseLogging: true,
};

// 生产环境配置
const prodConfig: WalletConfig = {
  enableErrorHandling: true,
  showErrorLogs: false,
  maxErrorLogs: 5,
  checkInterval: 60000, // 1分钟
  supportedWallets: ['ethereum'],
  verboseLogging: false,
};

// 测试环境配置
const testConfig: WalletConfig = {
  enableErrorHandling: false,
  showErrorLogs: false,
  maxErrorLogs: 0,
  checkInterval: 0,
  supportedWallets: [],
  verboseLogging: false,
};

/**
 * 获取当前环境的钱包配置
 */
export function getWalletConfig(): WalletConfig {
  const env = process.env.NODE_ENV || 'development';
  
  switch (env) {
    case 'production':
      return prodConfig;
    case 'test':
      return testConfig;
    case 'development':
    default:
      return devConfig;
  }
}

/**
 * 检查是否应该处理钱包扩展错误
 */
export function shouldHandleWalletErrors(): boolean {
  const config = getWalletConfig();
  return config.enableErrorHandling;
}

/**
 * 检查是否应该显示错误日志
 */
export function shouldShowErrorLogs(): boolean {
  const config = getWalletConfig();
  return config.showErrorLogs;
}

/**
 * 获取最大错误日志数量
 */
export function getMaxErrorLogs(): number {
  const config = getWalletConfig();
  return config.maxErrorLogs;
}

/**
 * 获取钱包扩展检查间隔
 */
export function getCheckInterval(): number {
  const config = getWalletConfig();
  return config.checkInterval;
}

/**
 * 获取支持的钱包类型列表
 */
export function getSupportedWallets(): string[] {
  const config = getWalletConfig();
  return config.supportedWallets;
}

/**
 * 检查是否启用详细日志
 */
export function isVerboseLoggingEnabled(): boolean {
  const config = getWalletConfig();
  return config.verboseLogging;
}

/**
 * 检查特定钱包类型是否被支持
 */
export function isWalletSupported(walletType: string): boolean {
  const supportedWallets = getSupportedWallets();
  return supportedWallets.includes(walletType.toLowerCase());
}

/**
 * 获取环境信息
 */
export function getEnvironmentInfo(): {
  nodeEnv: string;
  isDevelopment: boolean;
  isProduction: boolean;
  isTest: boolean;
} {
  const nodeEnv = process.env.NODE_ENV || 'development';
  
  return {
    nodeEnv,
    isDevelopment: nodeEnv === 'development',
    isProduction: nodeEnv === 'production',
    isTest: nodeEnv === 'test',
  };
}

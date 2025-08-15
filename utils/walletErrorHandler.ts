/**
 * 钱包扩展错误处理工具
 * 用于处理各种钱包扩展注入时的错误，避免影响应用正常运行
 */

import { 
  getWalletConfig, 
  shouldHandleWalletErrors, 
  shouldShowErrorLogs, 
  getMaxErrorLogs, 
  getCheckInterval,
  isVerboseLoggingEnabled 
} from './walletConfig'

// 钱包扩展错误类型
type WalletError = {
  type: 'ethereum' | 'other';
  message: string;
  error: Error;
};

// 错误处理器
class WalletErrorHandler {
  private static instance: WalletErrorHandler;
  private isInitialized = false;
  private errorCount = 0;
  private readonly MAX_ERRORS = getMaxErrorLogs();

  private constructor() {}

  static getInstance(): WalletErrorHandler {
    if (!WalletErrorHandler.instance) {
      WalletErrorHandler.instance = new WalletErrorHandler();
    }
    return WalletErrorHandler.instance;
  }

  /**
   * 初始化错误处理器
   */
  init(): void {
    if (this.isInitialized) return;
    
    // 检查是否应该启用错误处理
    if (!shouldHandleWalletErrors()) {
      console.log('🔒 钱包扩展错误处理已禁用');
      return;
    }
    
    this.isInitialized = true;
    this.setupGlobalErrorHandling();
    this.setupWalletExtensionHandling();
    
    if (isVerboseLoggingEnabled()) {
      console.log('🔒 钱包扩展错误处理器已初始化');
    }
  }

  /**
   * 设置全局错误处理
   */
  private setupGlobalErrorHandling(): void {
    // 立即捕获已存在的错误
    this.captureExistingErrors();
    
    // 处理未捕获的错误
    window.addEventListener('error', (event) => {
      if (this.shouldHandleError(event.error)) {
        this.handleError({
          type: 'other',
          message: event.message,
          error: event.error,
        });
        event.preventDefault();
      }
    });

    // 处理未处理的 Promise 拒绝
    window.addEventListener('unhandledrejection', (event) => {
      if (this.shouldHandleError(event.reason)) {
        this.handleError({
          type: 'other',
          message: 'Unhandled Promise Rejection',
          error: event.reason,
        });
        event.preventDefault();
      }
    });
  }

  /**
   * 捕获已存在的错误（在初始化时调用）
   */
  private captureExistingErrors(): void {
    // 检查控制台是否有未处理的错误
    const originalError = console.error;
    const originalWarn = console.warn;
    
    // 重写 console.error 来捕获错误
    console.error = (...args) => {
      const errorMessage = args.join(' ');
      if (this.shouldHandleError({ message: errorMessage })) {
        this.handleError({
          type: 'other',
          message: errorMessage,
          error: new Error(errorMessage),
        });
      }
      originalError.apply(console, args);
    };
    
    // 重写 console.warn 来捕获警告
    console.warn = (...args) => {
      const warnMessage = args.join(' ');
      if (this.shouldHandleError({ message: warnMessage })) {
        this.handleError({
          type: 'other',
          message: warnMessage,
          error: new Error(warnMessage),
        });
      }
      originalWarn.apply(console, args);
    };
  }

  /**
   * 设置钱包扩展处理
   */
  private setupWalletExtensionHandling(): void {
    // 安全地检查钱包扩展
    this.safeCheckWalletExtensions();
    
    // 定期检查钱包扩展状态
    const interval = getCheckInterval();
    if (interval > 0) {
      setInterval(() => {
        this.safeCheckWalletExtensions();
      }, interval);
    }
  }

  /**
   * 安全地检查钱包扩展
   */
  private safeCheckWalletExtensions(): void {
    try {
      // 检查 Ethereum 钱包
      if (typeof window !== 'undefined' && window.ethereum) {
        this.validateEthereumProvider();
      }
      

    } catch (error) {
      // 静默处理钱包扩展检查错误
      this.handleError({
        type: 'other',
        message: 'Wallet extension check failed',
        error: error as Error,
      });
    }
  }

  /**
   * 验证 Ethereum 提供者
   */
  private validateEthereumProvider(): void {
    try {
      const ethereum = (window as any).ethereum;
      if (ethereum && typeof ethereum.isMetaMask === 'function') {
        // MetaMask 可用
        console.log('✅ MetaMask 钱包扩展已连接');
      }
    } catch (error) {
      this.handleError({
        type: 'ethereum',
        message: 'Ethereum provider validation failed',
        error: error as Error,
      });
    }
  }



  /**
   * 判断是否应该处理这个错误
   */
  private shouldHandleError(error: any): boolean {
    if (!error) return false;
    
    const errorMessage = error.message || error.toString();
    
    // 检查是否是钱包扩展相关的错误
    const walletErrorPatterns = [
      /Cannot destructure property 'register'/,
      /Cannot read properties of null/,
      /Cannot read properties of undefined/,
      /ethereum.*redefine property/,

      /btc.*register/,
      /sui.*register/,
      /inpage\.js/,
      /content\.js/,
      /gt-provider-bridge/,
      /gt-window-provider/,
    ];

    return walletErrorPatterns.some(pattern => pattern.test(errorMessage));
  }

  /**
   * 处理钱包扩展错误
   */
  private handleError(walletError: WalletError): void {
    this.errorCount++;
    
    // 限制错误日志数量，避免控制台被刷屏
    if (shouldShowErrorLogs() && this.errorCount <= this.MAX_ERRORS) {
      console.warn(
        `🔒 钱包扩展错误 (${this.errorCount}/${this.MAX_ERRORS}):`,
        walletError.type,
        walletError.message
      );
    } else if (this.errorCount === this.MAX_ERRORS + 1) {
      console.warn('🔒 钱包扩展错误过多，后续错误将被静默处理');
    }
  }

  /**
   * 获取错误统计
   */
  getErrorStats(): { total: number; handled: number } {
    return {
      total: this.errorCount,
      handled: this.errorCount,
    };
  }

  /**
   * 重置错误计数
   */
  resetErrorCount(): void {
    this.errorCount = 0;
    console.log('🔒 钱包扩展错误计数已重置');
  }
}

// 导出单例实例
export const walletErrorHandler = WalletErrorHandler.getInstance();

// 默认导出
export default walletErrorHandler;

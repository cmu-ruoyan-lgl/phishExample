import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatAddress(address: string): string {
  if (!address) return ''
  return `${address.slice(0, 6)}...${address.slice(-4)}`
}

export function formatEther(wei: bigint | string): string {
  if (typeof wei === 'string') {
    wei = BigInt(wei)
  }
  const eth = Number(wei) / 1e18
  return eth.toFixed(6)
}

export function parseEther(eth: string): bigint {
  const value = parseFloat(eth)
  if (isNaN(value)) return BigInt(0)
  return BigInt(Math.floor(value * 1e18))
}

export function sleep(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms))
}

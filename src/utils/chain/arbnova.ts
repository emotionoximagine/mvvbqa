// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
export function GetBlockchainTxUrl(hash: string): string {
  return `https://nova.arbiscan.io/tx/${hash}`
}

export function GetBlockchainAddressUrl(isMainnet: boolean, address: string): string {
  return `https://nova.arbiscan.io/address/${address}`
}

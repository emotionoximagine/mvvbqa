// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
export function GetBlockchainTxUrl(isMainnet: boolean, hash: string): string {
  return isMainnet ? `https://snowtrace.io/tx/${hash}` : `https://testnet.snowtrace.io/tx/${hash}`;
}

export function GetBlockchainAddressUrl(isMainnet: boolean, address: string): string {
  return isMainnet ? `https://snowtrace.io/address/${address}` : `https://testnet.snowtrace.io/address/${address}`;
}

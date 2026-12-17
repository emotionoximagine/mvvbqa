// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { prisma } from '@/lib/prisma'

function parseMetadata(raw: unknown): Record<string, unknown> | null {
  if (!raw) return null
  if (typeof raw === 'object') return raw as Record<string, unknown>
  try {
    return JSON.parse(String(raw))
  } catch {
    return null
  }
}

/** Add settled invoice fiat amount to crowdfund raised total. */
export async function settleCrowdfundForInvoice(invoice: {
  amount: number
  metadata?: string | null
}): Promise<void> {
  try {
    const meta = parseMetadata(invoice.metadata)
    const publicId = meta?.crowdfund_public_id
    if (!publicId) return

    await prisma.crowdfunds.updateMany({
      where: {
        public_id: BigInt(String(publicId)),
        status: 1,
      },
      data: {
        raised_amount: {
          increment: Number(invoice.amount) || 0,
        },
      },
    })
  } catch (e) {
    console.error('[crowdfund] settle hook error', e)
  }
}

// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { useEffect, useState } from 'react'

import { useUserPresistStore } from '@/lib/store'

/**
 * Zustand persist starts with defaults until localStorage rehydrates.
 * Auth gates must wait — otherwise a fresh /dashboard load sees isLogin=false
 * and bounces to /login right after a successful sign-in (especially 2FA).
 */
export function useUserStoreHydrated(): boolean {
  const [hydrated, setHydrated] = useState(() => useUserPresistStore.persist.hasHydrated())

  useEffect(() => {
    if (useUserPresistStore.persist.hasHydrated()) {
      setHydrated(true)
      return
    }
    return useUserPresistStore.persist.onFinishHydration(() => {
      setHydrated(true)
    })
  }, [])

  return hydrated
}

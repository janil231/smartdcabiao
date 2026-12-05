import { useState, useEffect } from 'react'

const MOBILE_UA = /Android|iPhone|iPad|iPod|Mobile|Windows Phone/i

function isDesktopDevice() {
  if (typeof window === 'undefined') return false
  const hasCoarsePointer = window.matchMedia('(pointer: coarse)').matches
  const hasMobileUserAgent = MOBILE_UA.test(window.navigator.userAgent)
  return !hasCoarsePointer && !hasMobileUserAgent
}

export function useIsDesktop() {
  const [isDesktop, setIsDesktop] = useState(isDesktopDevice)

  useEffect(() => {
    const mq = window.matchMedia('(pointer: coarse)')
    const update = () => setIsDesktop(isDesktopDevice())
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])

  return isDesktop
}

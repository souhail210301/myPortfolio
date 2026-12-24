import { useEffect, useState } from 'react'

export default function ScrollProgress() {
  const [pct, setPct] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement
      const total = doc.scrollHeight - doc.clientHeight
      if (total <= 0) {
        setPct(0)
        return
      }
      setPct(Math.min(100, Math.max(0, (window.scrollY / total) * 100)))
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[3px] z-50 pointer-events-none"
      style={{ backgroundColor: 'transparent' }}
    >
      <div
        className="h-full origin-left"
        style={{
          width: `${pct}%`,
          background: 'linear-gradient(90deg, var(--dusk) 0%, var(--sunset) 100%)',
          transition: 'width 100ms linear',
        }}
      />
    </div>
  )
}

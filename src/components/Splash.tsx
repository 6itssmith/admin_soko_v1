import { useEffect, useRef, useState } from 'react'

interface SplashProps {
  /** Called once the video has finished (or the fallback completes) */
  onDone: () => void
  /**
   * Optional minimum time to show the splash even if the video is shorter,
   * so a tiny mp4 doesn't flash by. Default 1500ms.
   */
  minDurationMs?: number
}

/**
 * Brand splash — plays public/loading.mp4 full-bleed on a black background.
 * Falls back to a logo + animated gold progress bar if the video can't play.
 */
export default function Splash({ onDone, minDurationMs = 1500 }: SplashProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const [failed, setFailed] = useState(false)
  const [progress, setProgress] = useState(0)
  const startedAt = useRef<number>(Date.now())

  // Fallback progress animation — only runs if <video> errored
  useEffect(() => {
    if (!failed) return
    const start = Date.now()
    const tick = () => {
      const elapsed = Date.now() - start
      const pct = Math.min(100, (elapsed / minDurationMs) * 100)
      setProgress(pct)
      if (pct >= 100) {
        finish()
      } else {
        raf = requestAnimationFrame(tick)
      }
    }
    let raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [failed])

  const finish = () => {
    const elapsed = Date.now() - startedAt.current
    if (elapsed < minDurationMs) {
      setTimeout(onDone, minDurationMs - elapsed)
    } else {
      onDone()
    }
  }

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-bg-primary"
      role="status"
      aria-label="Loading Soko Transit"
    >
      {/* Background brand wash — subtle gold radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(212,160,23,0.10) 0%, rgba(10,10,10,0) 60%)',
        }}
      />

      {failed ? (
        <FallbackProgress progress={progress} />
      ) : (
        <video
          ref={videoRef}
          src="/loading.mp4"
          autoPlay
          muted
          playsInline
          preload="auto"
          onEnded={finish}
          onError={() => setFailed(true)}
          className="relative z-10 max-w-[90vw] max-h-[90vh] w-auto h-auto"
        />
      )}

      <p className="absolute bottom-10 left-1/2 -translate-x-1/2 text-[10px] uppercase tracking-[0.3em] text-gold/60 font-semibold">
        Soko Transit
      </p>
    </div>
  )
}

function FallbackProgress({ progress }: { progress: number }) {
  return (
    <div className="relative z-10 flex flex-col items-center gap-6 px-8 w-full max-w-xs">
      <div className="w-20 h-20 rounded-2xl bg-bg-card border border-gold/30 flex items-center justify-center shadow-lg shadow-gold/5">
        {/* Inline "S" mark — works even if the logo asset is missing */}
        <span className="text-gold text-3xl font-extrabold leading-none">S</span>
      </div>
      <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
        <div
          className="h-full bg-gold transition-[width] duration-100 ease-linear"
          style={{ width: `${progress}%` }}
        />
      </div>
      <p className="text-gray-500 text-[10px] uppercase tracking-widest">Loading console…</p>
    </div>
  )
}

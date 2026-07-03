import { useEffect, useRef, useState } from 'react'

interface SplashProps {
  /** Called once the video has finished playing */
  onDone: () => void
  /**
   * Optional minimum time to show the splash even if the video is shorter,
   * so a tiny mp4 doesn't flash by. Default 800ms.
   */
  minDurationMs?: number
}

/**
 * Brand splash — plays public/loading.mp4 full-bleed on a black background.
 * If the video can't play, falls back to a minimum wait so the app still boots.
 */
export default function Splash({ onDone, minDurationMs = 800 }: SplashProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const [failed, setFailed] = useState(false)
  const startedAt = useRef<number>(Date.now())

  const finish = () => {
    const elapsed = Date.now() - startedAt.current
    if (elapsed < minDurationMs) {
      setTimeout(onDone, minDurationMs - elapsed)
    } else {
      onDone()
    }
  }

  // Failsafe: if the video errors or never fires `ended` (some browsers
  // skip the ended event for autoplay with no user gesture), bail out
  // after the minimum duration so the app still mounts.
  useEffect(() => {
    if (!failed) return
    const t = setTimeout(finish, minDurationMs)
    return () => clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [failed])

  return (
    <div
      className="fixed inset-0 z-[100] bg-bg-primary overflow-hidden"
      role="status"
      aria-label="Loading Soko Transit"
    >
      {!failed && (
        <video
          ref={videoRef}
          src="/loading.mp4"
          autoPlay
          muted
          playsInline
          preload="auto"
          onEnded={finish}
          onError={() => setFailed(true)}
          className="absolute inset-0 w-full h-full object-cover"
        />
      )}
    </div>
  )
}

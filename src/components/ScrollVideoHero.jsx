import { useEffect, useRef, useState } from 'react'
import SmartImage from './SmartImage.jsx'
import useMediaQuery from '../hooks/useMediaQuery.js'
import usePrefersReducedMotion from '../hooks/usePrefersReducedMotion.js'

/**
 * Scroll-scrubbed cinematic hero.
 *
 * The section is ~3.2 viewports tall. Its stage sticks to the top for the first
 * ~2.2 viewports of travel, then releases into the next section. Scroll progress
 * across that travel is mapped 0 → 1 and drives `video.currentTime`, so the film
 * is *scrubbed*, never played: no play(), no autoplay, no loop.
 *
 * Smoothness model:
 *   scroll event → target progress (cheap, passive, no layout reads)
 *   rAF loop     → eased progress → one currentTime write per changed frame
 * The easing is frame-rate independent so 120Hz screens feel like 60Hz ones, and
 * the seek threshold keeps the seek queue shallow enough to paint every frame.
 *
 * Encoding: `public/videos/hero-scrub.*` are re-encoded from the supplied film
 * with a keyframe every 6 frames (0.25s at 24fps), no audio track, yuv420p,
 * H.264 High + faststart (plus a VP9 WebM twin). Frequent keyframes are what
 * make random seeking fast: with one keyframe per second every seek has to
 * decode up to a second of frames before it can paint, which reads as stutter.
 */

const POSTER = '/videos/hero-poster.jpg'
const SOURCES = [
  { src: '/videos/hero-scrub.mp4', type: 'video/mp4' },
  { src: '/videos/hero-scrub.webm', type: 'video/webm' },
]

const SMOOTHING = 0.18 // per 60fps frame; higher = tighter, lower = silkier
const SEEK_EPSILON = 0.01 // seconds — below one 24fps frame, so no frame is skipped
const FADE_END = 0.24 // scroll share at which the hero copy has fully receded
const COMPACT_QUERY = '(max-width: 719px), (max-height: 640px)'

export default function ScrollVideoHero({ children, search, fallbackImage }) {
  const sectionRef = useRef(null)
  const stageRef = useRef(null)
  const chromeRef = useRef(null)
  const videoRef = useRef(null)
  const barRef = useRef(null)
  const loadBarRef = useRef(null)

  const reducedMotion = usePrefersReducedMotion()
  const compact = useMediaQuery(COMPACT_QUERY)
  const [ready, setReady] = useState(false)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    if (reducedMotion) return undefined

    const section = sectionRef.current
    const stage = stageRef.current
    const chrome = chromeRef.current
    const video = videoRef.current
    if (!section || !stage || !chrome || !video) return undefined

    let sectionTop = 0
    let travel = 1
    let target = 0
    let current = 0
    let frame = 0
    let lastFrameTime = 0
    let duration = 0
    let videoReady = false
    let lastFade = -1
    let lastBar = -1
    let inert = false

    const paint = (progress) => {
      const fade = progress < FADE_END ? progress / FADE_END : 1
      if (Math.abs(fade - lastFade) > 0.004) {
        lastFade = fade
        chrome.style.opacity = fade === 0 ? '' : String(1 - fade)
        chrome.style.transform =
          fade === 0 ? '' : `translate3d(0, ${(-fade * 36).toFixed(1)}px, 0)`
        const nextInert = fade > 0.9
        if (nextInert !== inert) {
          inert = nextInert
          chrome.inert = inert
        }
      }

      if (barRef.current && Math.abs(progress - lastBar) > 0.001) {
        lastBar = progress
        barRef.current.style.transform = `scaleX(${progress})`
      }

      if (videoReady && duration > 0) {
        // Stop a hair short of `duration`: several browsers paint a black frame
        // when asked for the exact end. One 24fps frame is 0.042s.
        const time = Math.min(duration - 0.05, progress * duration)
        if (Math.abs(video.currentTime - time) > SEEK_EPSILON) video.currentTime = time
      }
    }

    const loop = (now) => {
      frame = 0
      const dt = lastFrameTime ? Math.min(64, now - lastFrameTime) : 16.67
      lastFrameTime = now
      const ease = 1 - Math.pow(1 - SMOOTHING, dt / 16.67)
      current += (target - current) * ease
      if (Math.abs(target - current) < 0.0002) current = target
      paint(current)
      if (current !== target) frame = requestAnimationFrame(loop)
      else lastFrameTime = 0
    }

    const kick = () => {
      if (frame) return
      lastFrameTime = 0
      frame = requestAnimationFrame(loop)
    }

    const readScroll = () => {
      const offset = window.scrollY - sectionTop
      target = offset <= 0 ? 0 : offset >= travel ? 1 : offset / travel
      kick()
    }

    const measure = (snap) => {
      sectionTop = section.getBoundingClientRect().top + window.scrollY
      travel = Math.max(1, section.offsetHeight - stage.offsetHeight)
      const offset = window.scrollY - sectionTop
      target = offset <= 0 ? 0 : offset >= travel ? 1 : offset / travel
      if (snap) {
        current = target
        paint(current)
      } else {
        kick()
      }
    }

    const markReady = () => {
      if (videoReady) return
      videoReady = true
      setReady(true)
      if (loadBarRef.current) loadBarRef.current.style.transform = 'scaleX(1)'
      paint(current)
      kick()
    }

    const checkBuffer = () => {
      if (videoReady || !duration) return
      const buffered = video.buffered
      const end = buffered.length ? buffered.end(buffered.length - 1) : 0
      const ratio = Math.min(1, end / duration)
      if (loadBarRef.current) loadBarRef.current.style.transform = `scaleX(${ratio})`
      if (ratio >= 0.92 && video.readyState >= 3) markReady()
    }

    const onMetadata = () => {
      duration = Number.isFinite(video.duration) ? video.duration : 0
      if (duration) video.currentTime = Math.min(duration - 0.05, current * duration)
      checkBuffer()
    }

    const onError = () => {
      if (!videoReady) setFailed(true)
    }

    // The film is only ever scrubbed; if anything tries to play it, stop it.
    const onPlay = () => video.pause()

    // iOS can ignore preload="auto" until it sees a gesture; nudge it once.
    const onFirstGesture = () => {
      if (video.readyState === 0) video.load()
    }

    video.addEventListener('loadedmetadata', onMetadata)
    video.addEventListener('progress', checkBuffer)
    video.addEventListener('canplaythrough', markReady)
    video.addEventListener('error', onError)
    video.addEventListener('play', onPlay)
    window.addEventListener('scroll', readScroll, { passive: true })
    window.addEventListener('resize', measure)
    window.addEventListener('orientationchange', measure)
    window.addEventListener('touchstart', onFirstGesture, { once: true, passive: true })

    const resizeObserver = new ResizeObserver(() => measure(false))
    resizeObserver.observe(section)

    if (video.readyState >= 1) onMetadata()

    // Slow connections: once the first frames are available, let the visitor in
    // rather than holding the experience hostage to the full buffer.
    const graceTimer = window.setTimeout(() => {
      if (!videoReady && video.readyState >= 2) markReady()
    }, 9000)

    measure(true)

    return () => {
      if (frame) cancelAnimationFrame(frame)
      window.clearTimeout(graceTimer)
      video.removeEventListener('loadedmetadata', onMetadata)
      video.removeEventListener('progress', checkBuffer)
      video.removeEventListener('canplaythrough', markReady)
      video.removeEventListener('error', onError)
      video.removeEventListener('play', onPlay)
      window.removeEventListener('scroll', readScroll)
      window.removeEventListener('resize', measure)
      window.removeEventListener('orientationchange', measure)
      window.removeEventListener('touchstart', onFirstGesture)
      resizeObserver.disconnect()
    }
  }, [reducedMotion])

  if (reducedMotion) {
    return (
      <section className="hero-cine hero-cine--static" id="top">
        <div className="hero-cine__stage">
          <div className="hero-cine__media" aria-hidden="true">
            <img className="hero-cine__poster" src={POSTER} alt="" />
          </div>
          <div className="hero-cine__scrim" aria-hidden="true" />
          <div className="hero-cine__chrome">
            <div className="hero-cine__content">
              <div className="container">{children}</div>
            </div>
            {search ? (
              <div className="hero-cine__search">
                <div className="container">{search}</div>
              </div>
            ) : null}
          </div>
        </div>
      </section>
    )
  }

  return (
    <>
      <section className="hero-cine" id="top" ref={sectionRef}>
        <div
          className={`hero-cine__stage${ready ? ' is-ready' : ''}${failed ? ' is-failed' : ''}`}
          ref={stageRef}
        >
          <div className="hero-cine__media" aria-hidden="true">
            <img className="hero-cine__poster" src={POSTER} alt="" fetchpriority="high" />
            <video
              ref={videoRef}
              className="hero-cine__video"
              poster={POSTER}
              preload="auto"
              muted
              playsInline
              disablePictureInPicture
              tabIndex={-1}
              aria-hidden="true"
            >
              {SOURCES.map((source) => (
                <source key={source.src} src={source.src} type={source.type} />
              ))}
            </video>
            {failed && fallbackImage ? (
              <SmartImage
                className="hero-cine__fallback"
                src={fallbackImage}
                alt=""
                priority
                sizes="100vw"
                widths={[768, 1280, 1920]}
              />
            ) : null}
          </div>

          <div className="hero-cine__scrim" aria-hidden="true" />

          <div className="hero-cine__chrome" ref={chromeRef}>
            <div className="hero-cine__content">
              <div className="container">{children}</div>
            </div>
            {!compact && search ? (
              <div className="hero-cine__search">
                <div className="container">{search}</div>
              </div>
            ) : null}
          </div>

          <div className="hero-cine__loader" aria-hidden="true">
            <span className="hero-cine__loader-label">Preparing the film</span>
            <span className="hero-cine__loader-track">
              <span ref={loadBarRef} />
            </span>
          </div>

          <div className="hero-cine__progress" aria-hidden="true">
            <span ref={barRef} />
          </div>
        </div>
      </section>

      {compact && search ? (
        <div className="hero-search-band">
          <div className="container">{search}</div>
        </div>
      ) : null}
    </>
  )
}

import { useEffect, useRef } from 'react'
import { cn } from '@/lib/utils'

interface HeroProps {
  onBookClick: () => void
  className?: string
}

export function Hero({ onBookClick, className }: HeroProps) {
  const videoRef = useRef<HTMLVideoElement>(null)

  // Desempenho (01/12): o topo nasce visível (sem a entrada em GSAP que segurava o LCP em opacity 0)
  // e o vídeo de fundo só baixa depois do load, com o hero na tela, fora de reduced-motion e economia de dados.
  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData
    // dez 2: no celular o hero fica só com o pôster (o vídeo pesava no Speed Index); no desktop segue igual
    if (saveData || window.matchMedia('(prefers-reduced-motion: reduce), (max-width: 767px)').matches) return
    let io: IntersectionObserver | undefined
    const start = () => {
      io = new IntersectionObserver(([e]) => {
        if (!e.isIntersecting) return video.pause()
        if (!video.src) video.src = '/hero-bg.mp4'
        video.play().catch(() => {})
      })
      io.observe(video)
    }
    if (document.readyState === 'complete') start()
    else window.addEventListener('load', start, { once: true })
    return () => {
      window.removeEventListener('load', start)
      io?.disconnect()
    }
  }, [])

  return (
    <section
      id="main-content"
      aria-label="Hero: Start your BJJ journey in Boerne"
      className={cn(
        'relative min-h-screen flex items-center overflow-hidden bg-[#0D0D0D] pt-16 md:pt-20',
        className
      )}
    >
      {/* Background video */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <video
          ref={videoRef}
          muted
          loop
          playsInline
          preload="none"
          poster="/hero-poster.webp"
          className="absolute inset-0 h-full w-full object-cover"
        />
      </div>

      {/* Dark overlay */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: 'rgba(0,0,0,0.65)' }}
        aria-hidden="true"
      />

      {/* Grid lines pattern */}
      <div className="pointer-events-none absolute inset-0 grid-lines-light" aria-hidden="true" />

      {/* Accent gradient */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          background: 'radial-gradient(ellipse 60% 50% at 70% 50%, var(--color-accent), transparent)',
        }}
        aria-hidden="true"
      />

      <div className="relative mx-auto w-full max-w-[1280px] px-6 py-16 md:px-10 md:py-24">
        <div className="flex flex-col items-center text-center gap-6">

          <img
            src="/logo.webp"
            alt="Relentless BJJ Squad"
            className="h-24 md:h-32 w-auto"
            width={534}
            height={561}
            fetchPriority="high"
          />

          <h1
            className="text-fluid-hero uppercase text-white"
            style={{ fontFamily: 'var(--font-display)', fontWeight: 700 }}
          >
            Start Jiu-Jitsu with<br />
            <span style={{ color: 'rgba(var(--accent-rgb), 0.95)' }}>
              a World Champion Team
            </span><br />
            in Boerne
          </h1>

          <p
            className="text-fluid-body text-white/75 max-w-2xl"
          >
            Led by World Champion coaches, Relentless BJJ Squad has created a welcoming space for all ages and fitness levels where everyone can start with confidence. Improvement on and off the mats is seen within weeks.
          </p>

          <p className="-mb-3 text-sm font-semibold text-white md:text-base">
            Kids classes for ages 4 to 13. First class free.
          </p>

          <div id="hero-cta" className="flex flex-wrap justify-center gap-3">
            <button type="button" onClick={onBookClick} className="hero-cta">
              <span className="hero-cta__layer hero-cta__layer--back" aria-hidden="true" />
              <span className="hero-cta__layer hero-cta__layer--mid" aria-hidden="true" />
              <span className="hero-cta__face">
                <span className="hero-cta__fill" aria-hidden="true" />
                <span className="hero-cta__label">Book my first free trial class</span>
                <span className="hero-cta__arrow" aria-hidden="true">
                  <ArrowRight />
                  <ArrowRight />
                </span>
              </span>
            </button>
          </div>

        </div>
      </div>
    </section>
  )
}

function ArrowRight() {
  return (
    <svg width="16" height="16" viewBox="0 0 18 18" fill="none" aria-hidden="true">
      <path d="M3.75 9H14.25" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M9 3.75L14.25 9 9 14.25" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

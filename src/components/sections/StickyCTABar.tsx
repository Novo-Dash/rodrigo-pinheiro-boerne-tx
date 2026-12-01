import { useEffect, useState } from 'react'
import { useBooking } from '@/nd'

interface StickyCTABarProps {
  onBookClick: () => void
}

export function StickyCTABar({ onBookClick }: StickyCTABarProps) {
  const { isOpen } = useBooking()
  const [pastHero, setPastHero] = useState(false)
  const [atFooter, setAtFooter] = useState(false)

  // Aparece quando o CTA do hero sai da tela; some com o rodapé na tela e com o formulário aberto.
  useEffect(() => {
    const hero = document.getElementById('hero-cta')
    const footer = document.querySelector('footer')
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.target === hero) setPastHero(!e.isIntersecting && e.boundingClientRect.top < 0)
        else setAtFooter(e.isIntersecting)
      }
    })
    if (hero) io.observe(hero)
    if (footer) io.observe(footer)
    return () => io.disconnect()
  }, [])

  if (!pastHero || atFooter || isOpen) return null

  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-40 md:hidden safe-area-bottom"
      style={{ background: 'rgba(13,13,13,0.96)', backdropFilter: 'blur(12px)' }}
      role="complementary"
      aria-label="Quick booking bar"
    >
      <div className="px-4 pt-3 pb-2">
        <button
          type="button"
          onClick={onBookClick}
          className="w-full inline-flex min-h-[52px] items-center justify-center rounded-none bg-[var(--color-accent)] text-sm font-bold uppercase tracking-wide text-[var(--color-accent-ink)] shadow-[0_8px_30px_rgba(var(--accent-rgb),0.35)] hover:bg-[var(--color-accent-hover)] hover:-translate-y-0.5 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]"
        >
          Book Free Trial Class →
        </button>
      </div>
    </div>
  )
}

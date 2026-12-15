import { useCallback } from 'react'
import { lazy, Suspense } from 'react'
import { BookingProvider, BookPage } from '@/nd'

/* Back to School campaign — a route here, not a second repo/Vercel project.
   Lazy: the main page never downloads its theme, fonts or sections. */
const BackToSchoolPage = lazy(() => import('@/back-to-school/BackToSchoolPage'))
const BtsBookPage = lazy(() => import('@/back-to-school/BookPage'))
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import {
  Hero,
  OurClasses,
  OurSchedule,
  Testimonials,
  HowToStart,
  OurInstructors,
  MoreOfUs,
  FAQ,
  Location,
  StickyCTABar,
} from '@/components/sections'
import { useModal } from '@/hooks/useModal'
import type { ModalTag } from '@/hooks/useModal'

export function LandingPage() {
  const { open } = useModal()

  // Every CTA opens the Novo Dash booking modal (ViewContent fires inside it).
  const handleBookClick = useCallback((tag?: ModalTag) => open(tag), [open])

  return (
    <div className="grain">
      <Navbar onBookClick={() => handleBookClick()} />

      <main>
        <Hero onBookClick={() => handleBookClick()} />
        <OurClasses onBookClick={handleBookClick} />
        <OurSchedule onBookClick={handleBookClick} />
        <Testimonials onBookClick={() => handleBookClick()} />
        <HowToStart onBookClick={() => handleBookClick()} />
        <OurInstructors onBookClick={() => handleBookClick()} />
        <MoreOfUs />
        <FAQ />
        <Location />
      </main>

      <Footer onBookClick={() => handleBookClick()} />

      <StickyCTABar onBookClick={() => handleBookClick()} />
    </div>
  )
}

// Desempenho (dez 2): sem react-router (~70 KB). Nenhuma página navega por dentro do app, então o caminho da URL basta.
export default function App() {
  const path = window.location.pathname.replace(/\/+$/, '') || '/'
  if (path === '/book') return <BookPage />
  if (path === '/back-to-school') return <Suspense fallback={null}><BackToSchoolPage /></Suspense>
  if (path === '/back-to-school/book') return <Suspense fallback={null}><BtsBookPage /></Suspense>
  return (
    <BookingProvider>
      <LandingPage />
    </BookingProvider>
  )
}

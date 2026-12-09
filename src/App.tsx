import { useCallback } from 'react'
import { lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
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
import { Button, SectionHeader } from '@/components/ui'
// Natal 2026 (variation C, Doces): layer + the letter to Santa. Remove both to restore.
import { NatalLayer } from '@/natal/NatalLayer'
import { NatalLetter } from '@/natal/Letter'

function LandingPage() {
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
        <NatalLetter
          variant="c"
          academy="Relentless BJJ Squad"
          city="Boerne"
          className="relative grid-lines py-20 md:py-28"
          innerClassName="mx-auto max-w-[1280px] px-6 md:px-10"
          head={
            <SectionHeader
              id="letter-heading"
              label="Letters to Santa"
              title="Dear Santa, this year I want to start jiu-jitsu"
              titleNode={<>Dear Santa, this year I want to start <span style={{ color: 'var(--color-accent)', whiteSpace: 'nowrap' }}>jiu-jitsu</span></>}
              subtitle="Some wishes fit in a letter. This one fits on the mats in Boerne."
              center
            />
          }
          cta={
            <Button onClick={() => handleBookClick()} size="lg">
              Book my first free trial class
            </Button>
          }
        />
        <FAQ />
        <Location />
      </main>

      <Footer onBookClick={() => handleBookClick()} />

      <StickyCTABar onBookClick={() => handleBookClick()} />
      <NatalLayer
        variant="c"
        header="header.fixed"
        headerZ={40}
        cta='button[class*="bg-[var(--color-accent)]"], .hero-cta'
        dropdowns={['header > div.bg-white']}
      />
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <BookingProvider>
              <LandingPage />
            </BookingProvider>
          }
        />
        <Route path="/book" element={<BookPage />} />
        <Route
          path="/back-to-school"
          element={
            <Suspense fallback={null}>
              <BackToSchoolPage />
            </Suspense>
          }
        />
        <Route
          path="/back-to-school/book"
          element={
            <Suspense fallback={null}>
              <BtsBookPage />
            </Suspense>
          }
        />
      </Routes>
    </BrowserRouter>
  )
}

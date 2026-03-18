'use client'

import { useState, useEffect, useCallback } from 'react'
import { useRouter, usePathname } from 'next/navigation'
import { tourSteps } from './tourSteps'
import { TourTooltip } from './TourTooltip'

interface TourOverlayProps {
  onComplete: () => void
  onSkip: () => void
}

export function TourOverlay({ onComplete, onSkip }: TourOverlayProps) {
  const router = useRouter()
  const pathname = usePathname()

  const [step, setStep] = useState(() => {
    if (typeof window === 'undefined') return 0
    const saved = localStorage.getItem('maistro_tour_step')
    return saved ? parseInt(saved, 10) : 0
  })

  const [spotlightRect, setSpotlightRect] = useState<DOMRect | null>(null)

  const currentStep = tourSteps[step]

  const queryTarget = useCallback(() => {
    if (!currentStep?.target) {
      setSpotlightRect(null)
      return
    }
    const el = document.querySelector(currentStep.target)
    if (el) {
      setSpotlightRect(el.getBoundingClientRect())
    } else {
      setSpotlightRect(null)
    }
  }, [currentStep])

  // Navigate to correct route and query target
  useEffect(() => {
    if (!currentStep) return

    if (currentStep.target && currentStep.route && pathname !== currentStep.route) {
      router.push(currentStep.route)
      const timer = setTimeout(queryTarget, 300)
      return () => clearTimeout(timer)
    }

    // Small delay to let page render
    const timer = setTimeout(queryTarget, 100)
    return () => clearTimeout(timer)
  }, [step, pathname, currentStep, router, queryTarget])

  // Re-query on resize
  useEffect(() => {
    const handleResize = () => queryTarget()
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [queryTarget])

  // Re-query on scroll
  useEffect(() => {
    const handleScroll = () => queryTarget()
    window.addEventListener('scroll', handleScroll, true)
    return () => window.removeEventListener('scroll', handleScroll, true)
  }, [queryTarget])

  // Save progress
  useEffect(() => {
    localStorage.setItem('maistro_tour_step', String(step))
  }, [step])

  const completeTour = useCallback(() => {
    localStorage.setItem('maistro_tour_complete', 'true')
    localStorage.removeItem('maistro_tour_step')
    onComplete()
  }, [onComplete])

  // Escape key to skip
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        completeTour()
        onSkip()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [completeTour, onSkip])

  const handleNext = useCallback(() => {
    if (step >= tourSteps.length - 1) {
      completeTour()
    } else {
      setStep((s) => s + 1)
    }
  }, [step, completeTour])

  const handleBack = useCallback(() => {
    if (step > 0) setStep((s) => s - 1)
  }, [step])

  const handleSkip = useCallback(() => {
    completeTour()
    onSkip()
  }, [completeTour, onSkip])

  const handleBookCall = useCallback(() => {
    window.open('https://calendly.com/maistro/onboarding', '_blank')
  }, [])

  if (!currentStep) return null

  const hasSpotlight = currentStep.target && spotlightRect

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        pointerEvents: 'none',
      }}
    >
      {/* SVG overlay with cutout */}
      <svg
        width="100%"
        height="100%"
        style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
      >
        <defs>
          <mask id="spotlight-mask">
            <rect width="100%" height="100%" fill="white" />
            {hasSpotlight && (
              <rect
                x={spotlightRect.x - 8}
                y={spotlightRect.y - 8}
                width={spotlightRect.width + 16}
                height={spotlightRect.height + 16}
                rx="10"
                fill="black"
              />
            )}
          </mask>
        </defs>
        <rect
          width="100%"
          height="100%"
          fill="rgba(0,0,0,0.55)"
          mask="url(#spotlight-mask)"
          style={{ pointerEvents: 'all' }}
        />
      </svg>

      {/* Blue highlight ring */}
      {hasSpotlight && (
        <div
          style={{
            position: 'absolute',
            left: spotlightRect.x - 8,
            top: spotlightRect.y - 8,
            width: spotlightRect.width + 16,
            height: spotlightRect.height + 16,
            border: '2px solid #2563EB',
            borderRadius: 10,
            pointerEvents: 'none',
            boxShadow: '0 0 0 4px rgba(37,99,235,0.15)',
          }}
        />
      )}

      {/* Tooltip */}
      <TourTooltip
        step={currentStep}
        stepIndex={step}
        total={tourSteps.length}
        rect={spotlightRect}
        onNext={handleNext}
        onBack={handleBack}
        onSkip={handleSkip}
        onBookCall={handleBookCall}
      />
    </div>
  )
}

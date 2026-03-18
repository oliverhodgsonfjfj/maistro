'use client'

import {
  LayoutDashboard,
  PenSquare,
  Network,
  ShieldAlert,
  Mail,
  MessageSquare,
  Users,
  DollarSign,
  Sparkles,
  PartyPopper,
  ArrowLeft,
  ArrowRight,
  X,
  Phone,
} from 'lucide-react'
import type { LucideProps } from 'lucide-react'
import type { TourStep } from './tourSteps'

const iconMap: Record<string, React.ForwardRefExoticComponent<Omit<LucideProps, 'ref'> & React.RefAttributes<SVGSVGElement>>> = {
  LayoutDashboard,
  PenSquare,
  Network,
  ShieldAlert,
  Mail,
  MessageSquare,
  Users,
  DollarSign,
  Sparkles,
  PartyPopper,
}

interface TourTooltipProps {
  step: TourStep
  stepIndex: number
  total: number
  rect: DOMRect | null
  onNext: () => void
  onBack: () => void
  onSkip: () => void
  onBookCall: () => void
}

export function TourTooltip({
  step,
  stepIndex,
  total,
  rect,
  onNext,
  onBack,
  onSkip,
  onBookCall,
}: TourTooltipProps) {
  const isCenter = step.tooltipPosition === 'center'
  const isFirst = stepIndex === 0
  const isLast = stepIndex === total - 1
  const accent = step.accentColor || '#2563EB'
  const Icon = iconMap[step.icon]

  const progress = ((stepIndex + 1) / total) * 100

  // Calculate position
  let style: React.CSSProperties = {
    position: 'fixed',
    width: 320,
    zIndex: 10000,
    pointerEvents: 'all',
  }

  if (isCenter || !rect) {
    style = {
      ...style,
      top: '50%',
      left: '50%',
      transform: 'translate(-50%, -50%)',
    }
  } else {
    const padding = 16
    const viewportW = typeof window !== 'undefined' ? window.innerWidth : 1200
    const viewportH = typeof window !== 'undefined' ? window.innerHeight : 800

    let top = rect.bottom + padding
    let left = rect.left

    // Flip above if too close to bottom
    if (top + 400 > viewportH) {
      top = rect.top - padding - 400
      if (top < 0) top = padding
    }

    // Flip left if too close to right edge
    if (left + 320 > viewportW - padding) {
      left = rect.right - 320
    }

    if (left < padding) left = padding

    style = { ...style, top, left }
  }

  // Completion screen
  if (isLast) {
    return (
      <div style={style}>
        <div
          className="rounded-xl bg-white"
          style={{ border: '0.5px solid #E5E7EB' }}
        >
          <div className="p-5">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-xs text-[#6B7280]">
                Step {stepIndex + 1} of {total}
              </span>
            </div>

            <div
              className="mb-1 h-[5px] w-full overflow-hidden rounded-full"
              style={{ background: '#E0E7FF' }}
            >
              <div
                className="h-full rounded-full transition-all duration-300"
                style={{ width: `${progress}%`, background: '#2563EB' }}
              />
            </div>

            <div className="mb-3 mt-5 flex items-center gap-2.5">
              {Icon && <Icon size={24} className="text-[#2563EB]" />}
              <h3 className="text-base font-semibold text-[#111827]">
                {step.title}
              </h3>
            </div>

            <p className="mb-5 text-[13px] leading-[1.6] text-[#6B7280]">
              {step.body}
            </p>

            {/* Three CTAs */}
            <div className="flex flex-col gap-2.5">
              <button
                onClick={onBookCall}
                className="flex w-full flex-col items-center rounded-lg bg-[#2563EB] px-4 py-2.5 transition-colors hover:bg-[#1D4ED8]"
              >
                <span className="flex items-center gap-1.5 text-sm font-medium text-white">
                  <Phone size={14} />
                  Book an onboarding call
                </span>
                <span className="text-xs text-white/70">
                  30 min with your account manager
                </span>
              </button>

              <button
                onClick={() =>
                  window.open('https://g2.com/products/maistro/reviews', '_blank')
                }
                className="flex w-full flex-col items-center rounded-lg px-4 py-2.5 transition-colors hover:bg-[#EFF6FF]"
                style={{ border: '0.5px solid #2563EB' }}
              >
                <span className="flex items-center gap-1.5 text-sm font-medium text-[#2563EB]">
                  Leave a quick review
                </span>
                <span className="text-xs text-[#6B7280]">
                  Takes 60 seconds
                </span>
              </button>

              <button
                onClick={onNext}
                className="flex w-full flex-col items-center rounded-lg px-4 py-2 text-sm text-[#6B7280] transition-colors hover:text-[#111827]"
              >
                <span>Get started</span>
                <span className="text-xs">Jump straight in</span>
              </button>
            </div>

            <p className="mt-4 text-center text-[11px] text-[#9CA3AF]">
              You can re-open this tour any time from Settings &rarr; Help
            </p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div style={style}>
      <div
        className="rounded-xl bg-white"
        style={{
          border: '0.5px solid #E5E7EB',
          borderLeft: step.accentColor
            ? `3px solid ${step.accentColor}`
            : undefined,
        }}
      >
        <div className="p-5">
          {/* Header */}
          <div className="mb-3 flex items-center justify-between">
            <span className="text-xs text-[#6B7280]">
              Step {stepIndex + 1} of {total}
            </span>
            <button
              onClick={onSkip}
              className="flex items-center gap-1 text-xs text-[#6B7280] transition-colors hover:text-[#111827]"
            >
              Skip tour
              <X size={12} />
            </button>
          </div>

          {/* Progress bar */}
          <div
            className="mb-4 h-[5px] w-full overflow-hidden rounded-full"
            style={{ background: '#E0E7FF' }}
          >
            <div
              className="h-full rounded-full transition-all duration-300"
              style={{ width: `${progress}%`, background: accent }}
            />
          </div>

          {/* Icon + Title */}
          <div className="mb-2 flex items-center gap-2.5">
            {Icon && (
              <Icon size={24} style={{ color: accent }} />
            )}
            <h3
              className="text-base font-semibold"
              style={{ color: step.accentColor || '#111827' }}
            >
              {step.title}
            </h3>
          </div>

          {/* Body */}
          <p className="mb-3 text-[13px] leading-[1.6] text-[#6B7280]">
            {step.body}
          </p>

          {/* Tip */}
          {step.tip && (
            <div
              className="mb-4 rounded text-xs leading-[1.6] text-[#92400E]"
              style={{
                background: '#FFFBEB',
                borderLeft: '2px solid #F59E0B',
                padding: '6px 10px',
              }}
            >
              <span className="mr-1">&#x1F4A1;</span> {step.tip}
            </div>
          )}

          {/* Navigation */}
          <div className="mb-3 flex items-center justify-between">
            {!isFirst ? (
              <button
                onClick={onBack}
                className="flex items-center gap-1 rounded-lg px-3 py-2 text-sm text-[#6B7280] transition-colors hover:bg-[#F3F4F6] hover:text-[#111827]"
              >
                <ArrowLeft size={14} />
                Back
              </button>
            ) : (
              <div />
            )}
            <button
              onClick={onNext}
              className="flex items-center gap-1 rounded-lg px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#1D4ED8]"
              style={{ background: accent }}
            >
              {isFirst ? "Let's go" : 'Continue'}
              <ArrowRight size={14} />
            </button>
          </div>

          {/* Divider + Book call */}
          <div
            className="border-t pt-3"
            style={{ borderColor: '#E5E7EB' }}
          >
            <button
              onClick={onBookCall}
              className="flex w-full items-center justify-center gap-1.5 rounded-lg px-4 py-2 text-sm font-medium text-[#2563EB] transition-colors hover:bg-[#EFF6FF]"
              style={{ border: '0.5px solid #2563EB' }}
            >
              <Phone size={14} />
              Book onboarding call
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

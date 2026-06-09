'use client'

import { useEffect, useRef, ReactNode } from 'react'

type Direction = 'up' | 'left' | 'right' | 'fade' | 'scale'

interface ScrollRevealProps {
  children: ReactNode
  delay?: number
  direction?: Direction
  className?: string
  threshold?: number
}

export default function ScrollReveal({
  children,
  delay = 0,
  direction = 'up',
  className = '',
  threshold = 0.12,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    // Skip animations for users who prefer reduced motion
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.classList.add('sr-visible')
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            el.classList.add('sr-visible')
          }, delay)
          observer.unobserve(el)
        }
      },
      { threshold, rootMargin: '0px 0px -40px 0px' }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [delay, threshold])

  const dirClass: Record<Direction, string> = {
    up: 'sr-base sr-up',
    left: 'sr-base sr-left',
    right: 'sr-base sr-right',
    fade: 'sr-base sr-fade',
    scale: 'sr-base sr-scale',
  }

  return (
    <div ref={ref} className={`${dirClass[direction]} ${className}`}>
      {children}
    </div>
  )
}

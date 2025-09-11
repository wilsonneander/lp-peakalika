"use client"

import type React from "react"

import { useEffect, useRef, useState } from "react"

interface AnimateOnScrollProps {
  children: React.ReactNode
  animationClass?: string // Classe CSS para a animação (ex: 'fade-in-up', 'slide-in-left')
  delay?: number // Atraso em milissegundos antes da animação começar
  threshold?: number // Limiar de visibilidade para o IntersectionObserver (0.0 a 1.0)
  rootMargin?: string // Margem da raiz para o IntersectionObserver (ex: '0px 0px -100px 0px')
}

export default function AnimateOnScroll({
  children,
  animationClass = "fade-in-up",
  delay = 0,
  threshold = 0.1,
  rootMargin = "0px",
}: AnimateOnScrollProps) {
  const [isVisible, setIsVisible] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          // Opcional: Desobservar após a primeira vez para animar apenas uma vez
          if (ref.current) {
            observer.unobserve(ref.current)
          }
        }
      },
      { threshold, rootMargin },
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current)
      }
    }
  }, [threshold, rootMargin])

  return (
    <div
      ref={ref}
      className={`
        transition-all duration-700 ease-out
        ${isVisible ? animationClass : "opacity-0"}
      `}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  )
}

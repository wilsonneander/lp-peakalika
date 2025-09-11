"use client"

import type React from "react"
import { useState, useEffect } from "react"
import Image from "next/image"

interface AnimatedFlightButtonProps {
  children: React.ReactNode
  className?: string
  onClick?: () => void
  href?: string
}

export default function AnimatedFlightButton({ children, className = "", onClick, href }: AnimatedFlightButtonProps) {
  const [isAnimating, setIsAnimating] = useState(false)
  const [isDone, setIsDone] = useState(false)
  const [animationStep, setAnimationStep] = useState(0)

  const handleClick = () => {
    if (onClick) onClick()

    if (isAnimating || isDone) return

    // Start animation
    setIsAnimating(true)
    setAnimationStep(1)
  }

  useEffect(() => {
    if (!isAnimating) return

    const timeouts: NodeJS.Timeout[] = []

    if (animationStep === 1) {
      // Step 1: Text fades out (mais rápido)
      timeouts.push(
        setTimeout(() => {
          setAnimationStep(2)
        }, 150), // Reduzido de 200ms para 150ms
      )
    }

    if (animationStep === 2) {
      // Step 2: Plane appears and starts moving (mais rápido)
      timeouts.push(
        setTimeout(() => {
          setAnimationStep(3)
        }, 200), // Reduzido de 300ms para 200ms
      )
    }

    if (animationStep === 3) {
      // Step 3: Plane flies across (mais rápido)
      timeouts.push(
        setTimeout(() => {
          setAnimationStep(4)
        }, 1200), // Reduzido de 2000ms para 1200ms
      )
    }

    if (animationStep === 4) {
      // Step 4: Show "Decolando!" and checkmark (mais rápido)
      timeouts.push(
        setTimeout(() => {
          setIsDone(true)
          setAnimationStep(5)

          // Redirect to external link if provided (mais rápido)
          if (href) {
            setTimeout(() => {
              window.open(href, "_blank", "noopener,noreferrer")
            }, 600) // Reduzido de 1000ms para 600ms
          }

          // Reset after 2 seconds (mais rápido)
          setTimeout(() => {
            setIsDone(false)
            setIsAnimating(false)
            setAnimationStep(0)
          }, 2000) // Reduzido de 3000ms para 2000ms
        }, 200), // Reduzido de 300ms para 200ms
      )
    }

    return () => {
      timeouts.forEach(clearTimeout)
    }
  }, [animationStep, isAnimating, href])

  return (
    <button
      onClick={handleClick}
      disabled={isAnimating}
      className={`
        relative overflow-hidden rounded-full border-none outline-none cursor-pointer
        transition-all duration-300 transform
        ${isAnimating ? "scale-95" : "hover:scale-105"}
        ${className}
      `}
    >
      {/* Default Text */}
      <span
        className={`
          block transition-all duration-200
          ${animationStep >= 1 && animationStep < 4 ? "opacity-0 scale-90" : "opacity-100 scale-100"}
        `}
      >
        {isDone ? "Decolando!" : children}
      </span>

      {/* Success Checkmark */}
      {isDone && (
        <div className="absolute right-4 top-1/2 -translate-y-1/2 animate-bounce">
          <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center shadow-lg">
            <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
            </svg>
          </div>
        </div>
      )}

      {/* Airplane Animation Container */}
      <div
        className={`
          absolute inset-0 overflow-hidden rounded-full pointer-events-none
          ${animationStep >= 2 && animationStep < 4 ? "opacity-100" : "opacity-0"}
          transition-opacity duration-200
        `}
      >
        {/* Background overlay during animation */}
        <div className="absolute inset-0 bg-black/10 rounded-full" />

        {/* Airplane */}
        <div
          className={`
            absolute top-1/2 -translate-y-1/2 w-8 h-8 z-10
            transition-all ease-linear
            ${animationStep >= 3 ? "left-full translate-x-4" : "-left-8 -translate-x-4"}
          `}
          style={{
            transitionDuration: animationStep >= 3 ? "1200ms" : "0ms", // Reduzido de 2000ms para 1200ms
          }}
        >
          <Image
            src="/images/airplane.webp"
            alt="Airplane"
            width={32}
            height={32}
            className="w-full h-full object-contain filter brightness-0 invert drop-shadow-sm"
          />
        </div>

        {/* Flight Trail */}
        <div
          className={`
            absolute top-1/2 -translate-y-0.5 h-0.5 bg-gradient-to-r from-white/60 to-transparent
            transition-all ease-linear
            ${animationStep >= 3 ? "left-0 w-full opacity-100" : "left-0 w-0 opacity-0"}
          `}
          style={{
            transitionDuration: animationStep >= 3 ? "1200ms" : "0ms", // Reduzido de 2000ms para 1200ms
          }}
        />

        {/* Animated Travel Icons */}
        {animationStep >= 3 && (
          <>
            {/* Suitcase */}
            <div
              className="absolute w-3 h-3 opacity-0 animate-pulse"
              style={{
                left: "30%",
                top: "35%",
                animationDelay: "100ms", // Reduzido de 200ms
                opacity: animationStep >= 3 ? 1 : 0,
              }}
            >
              <svg viewBox="0 0 16 16" fill="white" className="w-full h-full">
                <path d="M6 1a1 1 0 0 0-1 1v1H3a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2h-2V2a1 1 0 0 0-1-1H6zM5 2h6v1H5V2z" />
              </svg>
            </div>

            {/* Passport */}
            <div
              className="absolute w-3 h-3 opacity-0 animate-pulse"
              style={{
                left: "50%",
                top: "60%",
                animationDelay: "300ms", // Reduzido de 600ms
                opacity: animationStep >= 3 ? 1 : 0,
              }}
            >
              <svg viewBox="0 0 16 16" fill="white" className="w-full h-full">
                <path d="M2 2a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V2z" />
              </svg>
            </div>

            {/* Camera */}
            <div
              className="absolute w-3 h-3 opacity-0 animate-pulse"
              style={{
                left: "70%",
                top: "40%",
                animationDelay: "500ms", // Reduzido de 1000ms
                opacity: animationStep >= 3 ? 1 : 0,
              }}
            >
              <svg viewBox="0 0 16 16" fill="white" className="w-full h-full">
                <circle cx="8" cy="8" r="3" />
                <path d="M3 5a2 2 0 0 1 2-2h.5L6 2h4l.5 1H11a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5z" />
              </svg>
            </div>
          </>
        )}

        {/* Clouds */}
        {animationStep >= 3 && (
          <>
            <div
              className="absolute w-4 h-2 bg-white/20 rounded-full opacity-0"
              style={{
                left: "25%",
                top: "25%",
                animation: animationStep >= 3 ? "fadeIn 0.3s ease-out 0.4s forwards" : "none", // Mais rápido
              }}
            />
            <div
              className="absolute w-3 h-1.5 bg-white/15 rounded-full opacity-0"
              style={{
                left: "60%",
                top: "70%",
                animation: animationStep >= 3 ? "fadeIn 0.3s ease-out 0.6s forwards" : "none", // Mais rápido
              }}
            />
          </>
        )}
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: scale(0.8);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
      `}</style>
    </button>
  )
}

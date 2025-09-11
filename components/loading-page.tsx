"use client"

import { useEffect, useState } from "react"

interface LoadingPageProps {
  onComplete: () => void
}

export default function LoadingPage({ onComplete }: LoadingPageProps) {
  const [fadeOut, setFadeOut] = useState(false)

  useEffect(() => {
    const fillCompleteTimer = setTimeout(() => {
      const loaderElement = document.querySelector(".loader") as HTMLElement
      if (loaderElement) {
        loaderElement.style.animation = "none"
        loaderElement.style.background = "#ffffff"
        loaderElement.style.backgroundClip = "text"
        // @ts-ignore
        loaderElement.style.webkitBackgroundClip = "text"
        loaderElement.style.color = "white"
      }
    }, 4000)

    const startFadeOutTimer = setTimeout(() => {
      setFadeOut(true)
    }, 4500)

    const completeLoadingTimer = setTimeout(() => {
      onComplete()
    }, 5500)

    return () => {
      clearTimeout(fillCompleteTimer)
      clearTimeout(startFadeOutTimer)
      clearTimeout(completeLoadingTimer)
    }
  }, [onComplete])

  return (
    <div className={`loading-container ${fadeOut ? "fade-out" : ""}`}>
      <div className="content-wrapper">
        <div className="text-content">
          <div className="small-text">Comece a planejar hoje com à</div>
          <div className="company-name-wrapper">
            <div className="company-name loader">Peakalika</div>
          </div>
          <div className="subtitle">Turismo</div>
        </div>
      </div>
    </div>
  )
}

"use client" // This page needs to be a client component to manage state

import { useState } from "react"
import Navbar from "@/components/navbar"
import HeroBanner from "@/components/hero-banner"
import DestinationsSection from "@/components/destinations-section"
import DisneySection from "@/components/disney-section"
import ServicesSection from "@/components/services-section"
import VisaSection from "@/components/visa-section"
import TestimonialsSection from "@/components/testimonials-section"
import Footer from "@/components/footer"
import CustomChat from "@/components/custom-chat"
import LoadingPage from "@/components/loading-page" // Import the new LoadingPage component


export default function Home() {
  const [isLoading, setIsLoading] = useState(true)

  const handleLoadingComplete = () => {
    setIsLoading(false)
  }

  return (
    <>
      {isLoading && <LoadingPage onComplete={handleLoadingComplete} />}
      <main className={`min-h-screen bg-white ${isLoading ? "hidden" : ""}`}>
        {" "}
        {/* Hide main content while loading */}
        <Navbar />
        <HeroBanner />
        {/* Removidas as animações de rolagem */}
        <DestinationsSection />
        <DisneySection />
        <ServicesSection />
        <VisaSection />
        <TestimonialsSection />
        <Footer />
        <CustomChat />
      </main>
    </>
  )
}

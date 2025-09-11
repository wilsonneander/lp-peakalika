"use client"
import Image from "next/image"
import AnimateOnScroll from "./animate-on-scroll" // Importar o componente

export default function DisneySection() {
  const videoRef = [
    {
      //videoSrc: "/videos/video-4.mp4",
      videoSrc: "https://videos.pexels.com/video-files/19554738/19554738-uhd_2560_1440_24fps.mp4",
      title: "Disney Fireworks Magic",
    },
  ]

  return (
    <section className="py-8 bg-[#FF674A] relative overflow-hidden">
      {/* Magical sparkles */}
      <div className="absolute top-10 left-10 w-4 h-4 bg-white/30 rounded-full animate-pulse"></div>
      <div className="absolute top-20 right-20 w-2 h-2 bg-white/40 rounded-full animate-pulse delay-300"></div>
      <div className="absolute bottom-20 left-20 w-3 h-3 bg-white/25 rounded-full animate-pulse delay-700"></div>
      <div className="absolute bottom-10 right-10 w-5 h-5 bg-white/20 rounded-full animate-pulse delay-500"></div>

      <div className="container mx-auto px-4">
        {/* Disney Logo */}
        <div className="flex justify-center mb-6 w-full">
          <Image
            src="/images/walt-disney-world-logo.png"
            alt="Walt Disney World"
            width={400}
            height={120}
            className="h-30 w-auto drop-shadow-lg"
            priority
          />
        </div>

        <div className="text-center mb-8">
          <h2 className="text-white text-2xl md:text-3xl font-bold tracking-wide drop-shadow-lg">
            A Magia da Disney começa aqui
          </h2>
        </div>

        {/* Video Container */}
        <AnimateOnScroll animationClass="fade-in-up" delay={200}>
          <div className="flex justify-center mb-6">
            <div className="relative w-full">
              <div className="aspect-video relative rounded-2xl overflow-hidden shadow-2xl">
                {/* Video element */}
                <video
                  src={videoRef[0].videoSrc}
                  title="Disney Magic Video"
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="absolute inset-0 w-full h-full object-cover"
                  poster="/img/mickey-minnie-castle.jpg"
                />
                <div className="absolute inset-0 bg-black/10"></div>

                {/* Magical sparkles overlay on video */}
                <div className="absolute top-4 left-4 w-2 h-2 bg-white rounded-full animate-pulse"></div>
                <div className="absolute top-8 right-8 w-1 h-1 bg-white rounded-full animate-pulse delay-200"></div>
                <div className="absolute bottom-6 left-8 w-1.5 h-1.5 bg-white rounded-full animate-pulse delay-500"></div>
                <div className="absolute bottom-4 right-4 w-2 h-2 bg-white rounded-full animate-pulse delay-700"></div>
              </div>
            </div>
          </div>
        </AnimateOnScroll>

        {/* Description Text */}
        <AnimateOnScroll animationClass="fade-in-up" delay={400}>
          <div className="text-center mx-auto w-full">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 shadow-lg">
              <p className="text-white text-lg md:text-xl leading-relaxed font-light tracking-wide">
                O seu sonho vai virar realidade! Na Walt Disney World®, cada momento é único e com a Peakalika Turismo,
                você vive essa experiência com tudo planejado: hospedagem, ingressos para todos os parques e guiamento
                virtual exclusivo para aproveitar cada segundo sem filas e com os melhores roteiros.
              </p>
            </div>
          </div>
        </AnimateOnScroll>
      </div>

      {/* Bottom decorative wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1200 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-8">
          <path
            d="M0 120L50 110C100 100 200 80 300 70C400 60 500 60 600 65C700 70 800 80 900 85C1000 90 1100 90 1150 90L1200 90V120H1150C1100 120 1000 120 900 120C800 120 700 120 600 120C500 120 400 120 300 120C200 120 100 120 50 120H0Z"
            fill="white"
            fillOpacity="0.1"
          />
        </svg>
      </div>
    </section>
  )
}

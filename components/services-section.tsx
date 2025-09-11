"use client"

import { useState, useEffect } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import AnimatedFlightButton from "./animated-flight-button"
import AnimateOnScroll from "./animate-on-scroll" // Importar o componente

const services = [
  {
    id: 1,
    name: "Hospedagem",
    description: "Encontre os melhores hotéis e pousadas para sua viagem dos sonhos.",
    image: "/images/hosting.webp",
  },
  {
    id: 2,
    name: "Passagens",
    description: "Passagens aéreas com os melhores preços e condições de pagamento.",
    image: "/images/tickets.webp",
  },
  {
    id: 3,
    name: "Pacotes",
    description: "Pacotes completos com hospedagem, passagens e passeios inclusos.",
    image: "/images/packages.webp",
  },
  {
    id: 4,
    name: "Passeios",
    description: "Descubra os pontos turísticos mais incríveis com nossos guias especializados.",
    image: "/images/tours.webp",
  },
  {
    id: 5,
    name: "Transfers",
    description: "Transporte seguro e confortável do aeroporto até seu destino.",
    image: "/images/transfers.webp",
  },
  {
    id: 6,
    name: "Seguros",
    description: "Viaje com tranquilidade com nossos seguros de viagem completos.",
    image: "/images/insurance.webp",
  },
  {
    id: 7,
    name: "Aluguel de Carros",
    description: "Liberdade para explorar seu destino com carros de todas as categorias.",
    image: "/images/car-rental.webp",
  },
  {
    id: 8,
    name: "Universal",
    description: "Ingressos e pacotes para os parques da Universal Studios.",
    image: "/images/universal.webp",
  },
  {
    id: 9,
    name: "Xcaret",
    description: "Experiências únicas nos parques Xcaret no México.",
    image: "/images/xcaret.webp",
  },
  {
    id: 11,
    name: "Cruzeiros",
    description: "Explore o mundo em alto mar com os melhores cruzeiros.",
    image: "/images/cruise.webp",
  },
  {
    id: 12,
    name: "Disney",
    description: "Viva a magia da Disney com pacotes e ingressos exclusivos.",
    image: "/images/disney-services.webp",
  },
]

export default function ServicesCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)
  const [itemsToShow, setItemsToShow] = useState(3)
  const [activeCard, setActiveCard] = useState<number | null>(null)

  useEffect(() => {
    const updateItemsToShow = () => {
      if (window.innerWidth < 768) {
        setItemsToShow(1)
      } else if (window.innerWidth < 1024) {
        setItemsToShow(2)
      } else {
        setItemsToShow(3)
      }
    }

    updateItemsToShow()
    window.addEventListener("resize", updateItemsToShow)
    return () => window.removeEventListener("resize", updateItemsToShow)
  }, [])

  const extendedServices = [...services, ...services, ...services]
  const startIndex = services.length

  useEffect(() => {
    if (!isAutoPlaying) return

    const interval = setInterval(() => {
      setCurrentIndex((prev) => {
        const newIndex = prev + 1
        if (newIndex >= startIndex + services.length) {
          return startIndex
        }
        return newIndex
      })
    }, 5000)

    return () => clearInterval(interval)
  }, [isAutoPlaying, startIndex])

  const goToNext = () => {
    setIsAutoPlaying(false)
    setCurrentIndex((prev) => {
      const newIndex = prev + 1
      if (newIndex >= startIndex + services.length) {
        return startIndex
      }
      return newIndex
    })
    setTimeout(() => setIsAutoPlaying(true), 15000)
  }

  const goToPrev = () => {
    setIsAutoPlaying(false)
    setCurrentIndex((prev) => {
      const newIndex = prev - 1
      if (newIndex < startIndex) {
        return startIndex + services.length - 1
      }
      return newIndex
    })
    setTimeout(() => setIsAutoPlaying(true), 10000)
  }

  const handleCardTouch = (index: number) => {
    if (activeCard === index) {
      setActiveCard(null) // Se já está ativo, desativa
    } else {
      setActiveCard(index) // Ativa o card tocado
    }
  }

  return (
    <section id="services" className="w-full py-16 bg-white">
      <div className="container mx-auto px-4">
        {/* Header */}
        <AnimateOnScroll animationClass="fade-in-up">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl mb-6">
              NOSSOS <span className="text-[#FF674A] font-bold">SERVIÇOS</span>
            </h2>
            <p className="text-gray-600 text-lg max-w-[600px] mx-auto leading-relaxed">
              Na Peakalika Turismo, não vendemos apenas passagens, criamos experiências completas para que cada detalhe
              da sua viagem seja inesquecível. Por isso, oferecemos uma linha completa de serviços para
              facilitar sua jornada:
            </p>
          </div>
        </AnimateOnScroll>

        {/* Carousel */}
        <AnimateOnScroll animationClass="fade-in-up" delay={200}>
          <div className="relative">
            {/* Navigation Arrows */}
            <button
              onClick={goToPrev}
              className="absolute left-2 md:left-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 md:w-12 md:h-12 bg-[#FF674A] rounded-full shadow-lg border border-gray-200 flex items-center justify-center hover:shadow-xl transition-shadow duration-300"
            >
              <ChevronLeft className="w-5 h-5 md:w-6 md:h-6 text-white" />
            </button>

            <button
              onClick={goToNext}
              className="absolute right-2 md:right-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 md:w-12 md:h-12 bg-[#FF674A] rounded-full shadow-lg border border-gray-200 flex items-center justify-center hover:shadow-xl transition-shadow duration-300"
            >
              <ChevronRight className="w-5 h-5 md:w-6 md:h-6 text-white" />
            </button>

            {/* Carousel Container */}
            <div className="overflow-hidden mx-8 md:mx-12 lg:mx-16">
              <div
                className="flex transition-transform duration-600 ease-in-out"
                style={{
                  transform: `translateX(-${(currentIndex * 100) / itemsToShow}%)`,
                }}
              >
                {extendedServices.map((service, index) => (
                  <div
                    key={`${service.id}-${Math.floor(index / services.length)}`}
                    className="w-full md:w-1/2 lg:w-1/3 flex-shrink-0 px-2 md:px-3"
                  >
                    <div
                      className="group relative h-[400px] md:h-[450px] lg:h-[500px] rounded-lg overflow-hidden cursor-pointer transition-all duration-500 hover:shadow-xl"
                      onClick={() => handleCardTouch(index)}
                      onTouchStart={() => handleCardTouch(index)}
                    >
                      {/* Background Image */}
                      <div
                        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-100"
                        style={{
                          backgroundImage: `url(${service.image})`,
                        }}
                      />

                      {/* Initial State - Title at bottom */}
                      <div
                        className={`absolute bottom-0 left-0 right-0 p-4 md:p-6 transition-opacity duration-400 ${
                          activeCard === index ? "opacity-0 md:opacity-20" : "opacity-100 md:group-hover:opacity-20"
                        }`}
                      >
                        <h3 className="text-white text-lg md:text-xl font-semibold mb-2">{service.name}</h3>
                        <span className="block h-0.5 w-10 bg-[#FF674A]"></span>
                      </div>

                      {/* Desktop Hover State - Overlay completo centralizado */}
                      <div className="hidden md:flex absolute inset-0 bg-black/80 flex-col items-center justify-center p-4 md:p-6 text-center transition-all duration-500 transform translate-y-full group-hover:translate-y-0">
                        <h3 className="text-white text-xl md:text-2xl font-semibold mb-2">{service.name}</h3>
                        <span className="block h-0.5 w-10 bg-[#FF674A] mb-4"></span>
                        <p className="text-white text-sm leading-relaxed mb-6 max-w-xs">{service.description}</p>
                        <AnimatedFlightButton
                          className="bg-[#FF674A] text-white px-4 py-2 md:px-6 md:py-2 hover:bg-[#e55a42] transition-colors duration-400 font-medium text-sm"
                          href="https://wa.me/5541925165995?text=Olá! Gostaria de saber mais sobre os serviços da Peakalika Turismo!"
                        >
                          SAIBA MAIS
                        </AnimatedFlightButton>
                      </div>

                      {/* Mobile Active State - Painel que sobe de baixo */}
                      <div
                        className={`md:hidden absolute bottom-0 left-0 right-0 bg-black/90 backdrop-blur-sm p-4 text-center transition-all duration-500 ease-out ${
                          activeCard === index ? "translate-y-0 opacity-100" : "translate-y-full opacity-0"
                        }`}
                      >
                        <h3 className="text-white text-lg font-semibold mb-2">{service.name}</h3>
                        <span className="block h-0.5 w-10 bg-[#FF674A] mb-3 mx-auto"></span>
                        <p className="text-white text-sm leading-relaxed mb-4">{service.description}</p>
                        <AnimatedFlightButton
                          className="bg-[#FF674A] text-white px-4 py-2 hover:bg-[#e55a42] transition-colors duration-400 font-medium text-sm"
                          href="https://wa.me/5541925165995?text=Olá! Gostaria de saber mais sobre os serviços da Peakalika Turismo!"
                        >
                          SAIBA MAIS
                        </AnimatedFlightButton>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  )
}

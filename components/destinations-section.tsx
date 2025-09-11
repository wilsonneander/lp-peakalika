"use client"

import { useState } from "react"
import Image from "next/image"
import { Plane } from "lucide-react"
import AnimatedFlightButton from "./animated-flight-button"
import AnimateOnScroll from "./animate-on-scroll" // Importar o componente

export default function DestinationsSection() {
  const [showAllDestinations, setShowAllDestinations] = useState(false)

  const destinations = [
    {
      image: "/images/paris.webp",
      name: "EIFFEL / Paris",
      price: "A partir de R$460,86",
      link: "https://www.civitatis.com/pt/paris/sessao-fotografica-privada-torre-eiffel/?ag_aid=80927",
    },
    {
      image: "/images/rome.webp",
      name: "COLISEU / Roma",
      price: "A partir de R$467,64",
      link: "https://www.civitatis.com/pt/roma/visita-guiada-coliseu/?ag_aid=80927",
    },
    {
      image: "/images/spain.webp",
      name: "MADRID / Espanha",
      price: "Free tour",
      link: "https://www.civitatis.com/pt/madrid/visita-guiada-madrid/?ag_aid=80927",
    },
    {
      image: "/images/lisbon.avif", // substituindo lisboa.png pela nova imagem lisbon.avif
      name: "LISBOA / Portugal",
      price: "Free tour",
      link: "https://www.civitatis.com/pt/lisboa/free-tour-lisboa/?ag_aid=80927",
    },
    // Destinos ocultos inicialmente
    {
      image: "/images/london.webp",
      name: "LONDRES / Inglaterra",
      price: "Free tour",
      link: "https://www.civitatis.com/pt/londres/free-tour-londres/?ag_aid=80927",
    },
    {
      image: "/images/dubai.webp",
      name: "DUBAI / Emirados",
      price: "A partir de R$400,53",
      link: "https://www.civitatis.com/pt/dubai/tour-completo-dubai/?ag_aid=80927",
    },
    {
      image: "/images/Tokyo.avif",
      name: "TOKYO / Japão",
      price: "A partir de R$744,11",
      link: "https://www.civitatis.com/pt/toquio/tour-completo-toquio/?ag_aid=80927",
    },
    {
      image: "/images/venice.webp",
      name: "VENEZA / Itália",
      price: "A partir de R$243,98",
      link: "https://www.civitatis.com/pt/veneza/passeio-gondola-ponte-suspiros/?ag_aid=80927",
    },
  ]

  const visibleDestinations = showAllDestinations ? destinations : destinations.slice(0, 4)

  return (
    <section id="destinations" className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <AnimateOnScroll animationClass="fade-in-up">
          <div className="text-center mb-6">
            <h2 className="text-4xl md:text-5xl font-medium mb-4">
              <span className="text-[#141414]">DESTINOS </span>
              <span className="text-[#FF674A] font-bold">INTERNACIONAIS</span>
            </h2>
            <p className="text-gray-500 max-w-2xl mx-auto text-lg leading-relaxed">
              Viva experiências únicas, conheça culturas fascinantes e crie memórias que vão durar para sempre. Na
              Peakalika Turismo, selecionamos os melhores destinos internacionais para transformar o seu sonho de viajar
              em realidade, com pacotes planejados para oferecer conforto e segurança.
            </p>
          </div>
        </AnimateOnScroll>

        <AnimateOnScroll animationClass="fade-in-up" delay={200}>
          <div className="flex justify-center items-center mb-12">
            <div className="flex items-center">
              <div className="w-16 h-[2px] bg-gradient-to-r from-transparent via-gray-300 to-gray-300 relative">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-gray-300 via-gray-300 to-gray-300 opacity-50 animate-pulse"></div>
              </div>
              <div className="mx-4 p-3 bg-[#FF674A] rounded-full">
                <Plane className="w-6 h-6 text-white transform rotate-45" />
              </div>
              <div className="w-16 h-[2px] bg-gradient-to-r from-gray-300 via-gray-300 to-transparent relative">
                <div className="absolute inset-0 bg-gradient-to-r from-gray-300 via-gray-300 to-transparent opacity-50 animate-pulse"></div>
              </div>
            </div>
          </div>
        </AnimateOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {visibleDestinations.map((destination, index) => (
            <AnimateOnScroll key={index} animationClass="fade-in-up" delay={index * 100 + 300}>
              <a href={destination.link} target="_blank" rel="noopener noreferrer" className="block">
                <div
                  className={`group relative overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer ${
                    index >= 4 && showAllDestinations ? "animate-in slide-in-from-bottom-4 fade-in duration-500" : ""
                  }`}
                >
                  <div className="aspect-[4/3] relative">
                    <Image
                      src={destination.image || "/placeholder.svg"}
                      alt={destination.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>

                    {/* Faixa dividida com informações */}
                    <div className="absolute bottom-0 left-0 right-0 flex">
                      {/* Lado esquerdo - Nome do destino */}
                      <div className="flex-1 bg-[#FF674A] px-4 py-4">
                        <h3 className="text-white font-bold text-lg uppercase text-center">{destination.name}</h3>
                      </div>

                      {/* Lado direito - Preço e diárias */}
                      <div className="bg-[#FF8B19] px-4 py-4 flex items-center">
                        <div className="text-right">
                          <span className="text-white font-bold text-xs">{destination.price} </span>
                          <span className="text-white text-xs opacity-90">{destination.nights}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </a>
            </AnimateOnScroll>
          ))}
        </div>

        {/* Botão Mais Destinos */}
        {!showAllDestinations && (
          <AnimateOnScroll animationClass="fade-in-up" delay={600}>
            <div className="text-center">
              <AnimatedFlightButton
                onClick={() => setShowAllDestinations(true)}
                className="bg-[#ff8b19] text-white px-8 py-3 font-semibold uppercase tracking-wide hover:bg-[#e37155] hover:shadow-lg transition-all duration-300"
              >
                MAIS DESTINOS
              </AnimatedFlightButton>
            </div>
          </AnimateOnScroll>
        )}
      </div>
    </section>
  )
}

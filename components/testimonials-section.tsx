"use client"

import { useState } from "react"
import Image from "next/image"
import { ChevronLeft, ChevronRight, Star } from "lucide-react"
import AnimateOnScroll from "./animate-on-scroll" // Importar o componente

export default function TestimonialsSection() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0)

  const testimonials = [
    {
      name: "Isadora Martins",
      location: "Curitiba",
      rating: 5.0,
      comment: "Atendimento impecável! Todas as minhas próximas viagens serão com eles!",
      photo: "/images/isadora-client.png",
    },
    {
      name: "Laodicéia Luersen",
      location: "Curitiba",
      rating: 5.0,
      comment:
        "Excelente assessoria! Quero parabenizar pelo profissionalismo e todo suporte dado durante todo o processo! Super indico!",
      photo: "/images/laodiceia.webp",
    },
    {
      name: "Larissa Araújo",
      location: "Curitiba",
      rating: 5.0,
      comment:
        "Pessoas super atenciosas, trabalho de qualidade, faz guiamento pelos parques da disney e sempre tem promoção! Super recomendo",
      photo: "/images/Larissa-client.png",
    },
    {
      name: "Leo Witor",
      location: "Curitiba",
      rating: 5.0,
      comment:
        "Sensacional, sempre muito atenciosos e com uma capacidade de solucionar problemas que pareciam impossíveis. Recomendo demais.",
      photo: "/images/leo-client.webp",
    },
  ]

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  const currentReview = testimonials[currentTestimonial]

  return (
    <section id="clients" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row justify-center items-center gap-16">
          {/* Primeira coluna: Texto institucional */}
          <AnimateOnScroll animationClass="slide-in-left" threshold={0.2}>
            <div className="flex-1 text-center lg:text-left">
              <h2 className="text-4xl lg:text-5xl text-gray-800 mb-6 leading-tight">
                Recomendados
                <br />
                por mais de{" "}
                <span className="text-[#FF674A] font-semibold">
                  5.000
                  <br />
                  clientes!
                </span>
              </h2>

              <p className="text-gray-600 text-lg leading-relaxed mb-12 max-w-md mx-auto lg:mx-0">
                Viajar é viver histórias, e ninguém entende mais disso do que quem já embarcou com a Peakalika Turismo.
                Com atendimento personalizado, atenção aos detalhes e suporte do início ao fim, conquistamos a confiança
                de milhares de viajantes pelo mundo.
              </p>

              {/* Logos das empresas */}
              <div className="flex justify-center lg:justify-start items-center gap-8 flex-wrap opacity-60">
                <div className="grayscale hover:grayscale-0 transition-all duration-300">
                  <Image
                    src="/images/Tripadvisor.png"
                    alt="TripAdvisor"
                    width={120}
                    height={40}
                    className="h-8 w-auto"
                  />
                </div>
                <div className="grayscale hover:grayscale-0 transition-all duration-300">
                  <Image src="/images/Expedia.png" alt="Expedia" width={100} height={40} className="h-8 w-auto" />
                </div>
                <div className="grayscale hover:grayscale-0 transition-all duration-300">
                  <Image src="/images/booking.png" alt="Booking.com" width={120} height={40} className="h-8 w-auto" />
                </div>
                <div className="grayscale hover:grayscale-0 transition-all duration-300">
                  <Image src="/images/Airbnb.png" alt="Airbnb" width={100} height={40} className="h-8 w-auto" />
                </div>
              </div>
            </div>
          </AnimateOnScroll>

          {/* Segunda coluna: Carrossel de Avaliações */}
          <AnimateOnScroll animationClass="slide-in-right" delay={200} threshold={0.2}>
            <div className="flex-1 relative">
              <div className="relative max-w-lg mx-auto">
                <div key={currentTestimonial} className="animate-in slide-in-from-right-4 fade-in duration-500">
                  {/* Balão de Avaliação */}
                  <div className="bg-[#511111] rounded-2xl p-8 pt-12 relative shadow-xl transition-all duration-500 hover:shadow-2xl transform hover:scale-105">
                    {/* Foto do cliente - sobreposta com animação */}
                    <div className="absolute -top-8 left-6 transition-all duration-500 hover:scale-110">
                      <div className="w-16 h-16 rounded-full overflow-hidden border-4 border-white shadow-lg transition-all duration-300 hover:border-[#FF674A]">
                        <Image
                          src={currentReview.photo || "/placeholder.svg"}
                          alt={currentReview.name}
                          width={64}
                          height={64}
                          className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                        />
                      </div>
                    </div>

                    {/* Badge de localização com animação */}
                    <div className="absolute top-4 left-6 transition-all duration-300 hover:scale-105">
                      <span className="bg-white text-gray-800 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wide shadow-md">
                        📍 {currentReview.location}
                      </span>
                    </div>

                    {/* Logo do Google e avaliação com animação */}
                    <div className="absolute top-4 right-4 flex items-center gap-2 transition-all duration-300 hover:scale-105">
                      <div className="flex items-center gap-1">
                        <span className="text-white font-bold text-sm">{currentReview.rating}</span>
                        <div className="flex">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className="w-4 h-4 fill-yellow-400 text-yellow-400 transition-all duration-200 hover:scale-125"
                              style={{ animationDelay: `${i * 100}ms` }}
                            />
                          ))}
                        </div>
                      </div>
                      <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center transition-all duration-300 hover:bg-blue-50">
                        <span className="text-xs font-bold text-blue-600">G</span>
                      </div>
                    </div>

                    {/* Nome do cliente com link e animação */}
                    <a
                      href="https://share.google/gYFsKAigdeIeKXaow"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block transition-all duration-300 hover:scale-105 group"
                    >
                      <h3 className="text-white font-bold text-xl mb-4 mt-4 group-hover:text-[#FF674A] transition-colors duration-300 cursor-pointer">
                        {currentReview.name}
                        <span className="inline-block ml-2 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-0 group-hover:translate-x-1">
                          →
                        </span>
                      </h3>
                    </a>

                    {/* Comentário com animação de fade */}
                    <p className="text-white/90 italic leading-relaxed text-sm transition-all duration-500 hover:text-white">
                      "{currentReview.comment}"
                    </p>
                  </div>
                </div>

                {/* Setas de navegação - Ajustadas para mobile */}
                <button
                  onClick={prevTestimonial}
                  className="absolute top-1/2 -left-4 lg:-left-6 transform -translate-y-1/2 w-10 h-10 lg:w-12 lg:h-12 bg-[#FF674A] rounded-full flex items-center justify-center hover:bg-[#e55a3d] transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-110"
                >
                  <ChevronLeft className="w-5 h-5 lg:w-6 lg:h-6 text-white" />
                </button>

                <button
                  onClick={nextTestimonial}
                  className="absolute top-1/2 -right-4 lg:-right-6 transform -translate-y-1/2 w-10 h-10 lg:w-12 lg:h-12 bg-[#FF674A] rounded-full flex items-center justify-center hover:bg-[#e55a3d] transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-110"
                >
                  <ChevronRight className="w-5 h-5 lg:w-6 lg:h-6 text-white" />
                </button>

                {/* Indicadores */}
                <div className="flex justify-center mt-6 gap-2">
                  {testimonials.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentTestimonial(index)}
                      className={`w-2 h-2 rounded-full transition-all duration-300 hover:scale-125 ${
                        index === currentTestimonial ? "bg-[#FF674A] w-8" : "bg-gray-300 hover:bg-gray-400"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </AnimateOnScroll>
        </div>
      </div>
    </section>
  )
}

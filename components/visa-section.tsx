"use client"

import Image from "next/image"
import AnimatedFlightButton from "./animated-flight-button"

export default function VisaSection() {
  return (
    <section id="visa" className="w-full py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="bg-[#FF674A] rounded-2xl overflow-visible flex flex-col lg:flex-row relative">
          {/* Mobile: Text Block First - Desktop: Text Block Second */}
          <div className="relative w-full lg:basis-[65%] flex flex-col justify-center p-6 md:p-8 lg:pl-24 lg:pr-16 lg:py-12 z-10 order-1 lg:order-2">
            {/* Background com opacidade - APENAS NO DESKTOP */}
            <div
              className="absolute inset-0 bg-cover bg-center opacity-13 z-[-1] rounded-2xl hidden lg:block"
              style={{ backgroundImage: "url('/images/new-york.webp')" }}
            ></div>
            <div className="mx-auto text-center lg:text-left max-w-md lg:max-w-none">
              <p className="text-white/90 text-xs md:text-sm font-medium tracking-wider uppercase mb-3 md:mb-4">
                ASSESSORIA ESPECIALIZADA EM VISTOS
              </p>

              <h2 className="text-white text-2xl md:text-3xl lg:text-4xl font-bold leading-tight mb-4 md:mb-6">
                SEU VISTO AMERICANO SEM
                <br />
                PREOCUPAÇÕES
              </h2>

              <p className="text-white/90 text-base md:text-lg leading-relaxed mb-6 md:mb-8">
                Com atendimento personalizado, cuidamos de todo o processo do visto americano, do formulário à
                entrevista.
                <br />
                Você só pensa na melhor parte: embarcar para os EUA e viver sua viagem dos sonhos.
              </p>

              {/* Button - Hidden on mobile, shown on desktop */}
              <div className="hidden lg:block">
                <AnimatedFlightButton
                  className="bg-[#ff8b19] text-white px-8 py-3 font-semibold uppercase tracking-wide hover:bg-[#e37155] hover:shadow-lg transition-all duration-300"
                  href="https://wa.me/5541925165995?text=Olá! Preciso de ajuda com assessoria de vistos. Podem me orientar sobre o processo?"
                >
                  FALE COM NOSSO CONSULTOR
                </AnimatedFlightButton>
              </div>
            </div>
          </div>

          {/* Mobile: Image Block Second - Desktop: Image Block First */}
          <div className="relative w-full lg:basis-[35%] flex items-center justify-center pb-8 md:pb-12 lg:pb-0 order-2 lg:order-1">
            <div className="relative w-full max-w-[18rem] md:max-w-[21rem] aspect-[21/32] mx-auto lg:w-[21rem] lg:h-[32rem] group cursor-pointer">
              <div className="relative w-full h-full overflow-hidden rounded-lg shadow-2xl transition-all duration-500 group-hover:shadow-3xl group-hover:scale-105">
                <Image
                  src="/images/passaport.webp"
                  alt="Passaporte brasileiro"
                  fill
                  className="object-cover transition-all duration-700 group-hover:scale-110 group-hover:brightness-110"
                />

                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/0 to-white/20 opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
                <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/30 to-transparent skew-x-12"></div>
                <div className="absolute top-4 right-4 w-2 h-2 bg-white/60 rounded-full opacity-0 group-hover:opacity-100 group-hover:animate-bounce transition-all duration-500 delay-200"></div>
                <div className="absolute top-8 left-6 w-1 h-1 bg-white/40 rounded-full opacity-0 group-hover:opacity-100 group-hover:animate-pulse transition-all duration-500 delay-400"></div>
                <div className="absolute bottom-6 right-8 w-1.5 h-1.5 bg-white/50 rounded-full opacity-0 group-hover:opacity-100 group-hover:animate-ping transition-all duration-500 delay-600"></div>
                <div className="absolute inset-0 rounded-lg border-2 border-white/0 group-hover:border-white/40 transition-all duration-500"></div>
              </div>
            </div>
          </div>

          {/* Mobile: Button Block Third - Only shown on mobile */}
          <div className="relative w-full flex justify-center p-6 md:p-8 lg:hidden order-3">
            <AnimatedFlightButton
              className="bg-[#ff8b19] text-white px-8 py-3 font-semibold uppercase tracking-wide hover:bg-[#e37155] hover:shadow-lg transition-all duration-300"
              href="https://wa.me/5541925165995?text=Olá! Preciso de ajuda com assessoria de vistos. Podem me orientar sobre o processo?"
            >
              FALE COM NOSSO CONSULTOR
            </AnimatedFlightButton>
          </div>
        </div>
      </div>
    </section>
  )
}

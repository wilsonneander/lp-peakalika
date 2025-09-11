"use client"

import type React from "react"
import { useState } from "react"
import Image from "next/image"

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const mobileMenuItems = [
    { name: "Passagens", href: "#tickets" },
    { name: "Destinos", href: "#destinations" },
    { name: "Disney", href: "https://peakalika.suncoastusa.com.br/?chave=643FA7F5-DECF-457B-880E-0018D8284198" },
    { name: "Serviços", href: "#services" },
    { name: "Vistos", href: "#visa" },
    { name: "Clientes", href: "#clients" },
  ]

  const toggleMobileMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith("#")) {
      e.preventDefault()
      const element = document.querySelector(href)
      if (element) {
        element.scrollIntoView({ behavior: "smooth" })
      }
    }
  }

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-40 backdrop-blur-md border-b border-white/10 opacity-100 bg-transparent">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-full overflow-hidden">
                <Image
                  src="/images/logo-peakalika.webp"
                  alt="Peakalika Turismo"
                  width={40}
                  height={40}
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="font-bold text-white text-lg">Peakalika Turismo</span>
            </div>

            <div className="hidden lg:flex items-center space-x-8 absolute left-1/2 transform -translate-x-1/2">
              <a
                href="#tickets"
                onClick={(e) => handleSmoothScroll(e, "#tickets")}
                className="flex flex-col items-center text-white hover:text-[#FF674A] transition-colors group"
              >
                <div className="w-6 h-6 mb-1 group-hover:scale-110 transition-transform">
                  <Image
                    src="/images/tickets-nav.webp"
                    alt="Passagens"
                    width={24}
                    height={24}
                    className="w-full h-full object-contain filter brightness-0 invert"
                  />
                </div>
                <span className="text-sm font-medium">Passagens</span>
              </a>

              <a
                href="#destinations"
                onClick={(e) => handleSmoothScroll(e, "#destinations")}
                className="flex flex-col items-center text-white hover:text-[#FF674A] transition-colors group"
              >
                <div className="w-6 h-6 mb-1 group-hover:scale-110 transition-transform">
                  <Image
                    src="/images/destinations.webp"
                    alt="Destinos"
                    width={24}
                    height={24}
                    className="w-full h-full object-contain filter brightness-0 invert"
                  />
                </div>
                <span className="text-sm font-medium">Destinos</span>
              </a>

              <a
                href="https://peakalika.suncoastusa.com.br/?chave=643FA7F5-DECF-457B-880E-0018D8284198"
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center text-white hover:text-[#FF674A] transition-colors group"
              >
                <div className="w-6 h-6 mb-1 group-hover:scale-110 transition-transform">
                  <Image
                    src="/images/disney.webp"
                    alt="Disney"
                    width={24}
                    height={24}
                    className="w-full h-full object-contain filter brightness-0 invert"
                  />
                </div>
                <span className="text-sm font-medium">Disney</span>
              </a>

              <a
                href="#services"
                onClick={(e) => handleSmoothScroll(e, "#services")}
                className="flex flex-col items-center text-white hover:text-[#FF674A] transition-colors group"
              >
                <div className="w-6 h-6 mb-1 group-hover:scale-110 transition-transform">
                  <Image
                    src="/images/services.webp"
                    alt="Serviços"
                    width={24}
                    height={24}
                    className="w-full h-full object-contain filter brightness-0 invert"
                  />
                </div>
                <span className="text-sm font-medium">Serviços</span>
              </a>

              <a
                href="#visa"
                onClick={(e) => handleSmoothScroll(e, "#visa")}
                className="flex flex-col items-center text-white hover:text-[#FF674A] transition-colors group"
              >
                <div className="w-6 h-6 mb-1 group-hover:scale-110 transition-transform">
                  <Image
                    src="/images/visa.webp"
                    alt="Vistos"
                    width={24}
                    height={24}
                    className="w-full h-full object-contain filter brightness-0 invert"
                  />
                </div>
                <span className="text-sm font-medium">Vistos</span>
              </a>

              <a
                href="#clients"
                onClick={(e) => handleSmoothScroll(e, "#clients")}
                className="flex flex-col items-center text-white hover:text-[#FF674A] transition-colors group"
              >
                <div className="w-6 h-6 mb-1 group-hover:scale-110 transition-transform">
                  <Image
                    src="/images/clients.webp"
                    alt="Clientes"
                    width={24}
                    height={24}
                    className="w-full h-full object-contain filter brightness-0 invert"
                  />
                </div>
                <span className="text-sm font-medium">Clientes</span>
              </a>
            </div>

            {/* Mobile Menu Button */}
            <label className="lg:hidden relative z-50">
              <input type="checkbox" className="hidden" checked={isMenuOpen} onChange={toggleMobileMenu} />
              {/* Menu Circle */}
              <span
                className={`
                  absolute -right-2 -top-6 z-40 w-12 h-12 bg-white rounded-full
                  transition-all duration-500 ease-in-out cursor-pointer
                  ${isMenuOpen ? "shadow-[0_0_0_100vw_white,0_0_0_100vh_white] rounded-none" : "shadow-[0_0_0_0_white,0_0_0_0_white]"}
                `}
              >
                {/* Hamburger Icon */}
                <span
                  className={`
                    absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-6 h-0.5 bg-[#FF674A] block
                    origin-center transition-all duration-500 ease-in-out
                    before:content-[''] before:absolute before:block before:w-full before:h-full 
                    before:bg-[#FF674A] before:-top-2 before:transition-all before:duration-500
                    after:content-[''] after:absolute after:block after:w-full after:h-full 
                    after:bg-[#FF674A] after:-bottom-2 after:transition-all after:duration-500
                    ${isMenuOpen ? "rotate-45 before:rotate-90 before:top-0 after:rotate-90 after:bottom-0" : ""}
                  `}
                />
              </span>
            </label>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Items */}
      <ul
        className={`
          fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50
          transition-opacity duration-250 ease-in-out lg:hidden w-full max-w-xs
          ${isMenuOpen ? "opacity-100" : "opacity-0 pointer-events-none"}
        `}
      >
        {/* Logo e nome da empresa */}
        <li className="mb-10 flex flex-col items-center">
          <div className="w-20 h-20 rounded-full overflow-hidden p-1 mb-3 shadow-lg">
            <Image
              src="/images/logo-peakalika.webp"
              alt="Peakalika Turismo"
              width={80}
              height={80}
              className="w-full h-full object-cover"
            />
          </div>
          <h2 className="text-[#FF674A] text-2xl font-bold">Peakalika Turismo</h2>
          <div className="mt-2 h-0.5 w-16 bg-[#FF674A]/30 rounded-full"></div>
        </li>

        {mobileMenuItems.map((item, index) => (
          <li key={item.name} className="mb-6">
            <a
              href={item.href}
              onClick={(e) => {
                handleSmoothScroll(e, item.href)
                setIsMenuOpen(false)
              }}
              className={`block text-[#FF674A] font-bold text-center hover:text-[#e55a42] transition-colors duration-300 transform transition-transform duration-500 ease-out text-lg ${
                isMenuOpen ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
              }`}
              style={{
                transitionDelay: isMenuOpen ? `${index * 100 + 100}ms` : "0ms",
              }}
            >
              {item.name}
            </a>
          </li>
        ))}

        {/* Social Media Icons */}
        <li className="mt-8 flex justify-center gap-4">
          <a
            href="https://www.facebook.com/peakalikaturismo"
            target="_blank"
            rel="noopener noreferrer"
            className={`w-12 h-12 bg-[#1877F2] rounded-full flex items-center justify-center hover:scale-110 transition-all duration-300 transform ${
              isMenuOpen ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
            }`}
            style={{
              transitionDelay: isMenuOpen ? `${mobileMenuItems.length * 100 + 200}ms` : "0ms",
            }}
          >
            <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
            </svg>
          </a>

          <a
            href="https://www.instagram.com/peakalikaturismo/"
            target="_blank"
            rel="noopener noreferrer"
            className={`w-12 h-12 bg-gradient-to-r from-[#833AB4] via-[#FD1D1D] to-[#F77737] rounded-full flex items-center justify-center hover:scale-110 transition-all duration-300 transform ${
              isMenuOpen ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
            }`}
            style={{
              transitionDelay: isMenuOpen ? `${mobileMenuItems.length * 100 + 300}ms` : "0ms",
            }}
          >
            <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.073-1.689-.073-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.40z" />
            </svg>
          </a>
        </li>
      </ul>

      <style jsx>{`
        @media (max-width: 1024px) {
          body {
            overflow-x: hidden;
          }
        }
      `}</style>
    </>
  )
}

"use client"

import { useState } from "react"
import { ChevronDown, Menu, X, Plane, MapPin, Castle, Settings, Users, FileText } from "lucide-react"
import Image from "next/image"

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isServicesOpen, setIsServicesOpen] = useState(false)

  const services = ["Hospedagens", "Passagens", "Pacotes", "Passeios", "Traslados", "Seguros"]

  return (
    <header className="bg-[#1e3a8a] text-white relative z-50">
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
                className="object-cover"
              />
            </div>
            <span className="font-bold text-lg">Peakalika Turismo</span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#" className="flex flex-col items-center hover:text-[#ff6b35] transition-colors group">
              <Plane className="w-5 h-5 mb-1 group-hover:scale-110 transition-transform" />
              <span className="text-sm font-medium">Passagens</span>
            </a>
            <a href="#destinations" className="flex flex-col items-center hover:text-[#ff6b35] transition-colors group">
              <MapPin className="w-5 h-5 mb-1 group-hover:scale-110 transition-transform" />
              <span className="text-sm font-medium">Destinos</span>
            </a>
            <a
              href="https://peakalika.suncoastusa.com.br/?chave=643FA7F5-DECF-457B-880E-0018D8284198"
              className="flex flex-col items-center hover:text-[#ff6b35] transition-colors group"
            >
              <Castle className="w-5 h-5 mb-1 group-hover:scale-110 transition-transform" />
              <span className="text-sm font-medium">Disney</span>
            </a>

            {/* Services Dropdown */}
            <div className="relative">
              <button
                className="flex flex-col items-center hover:text-[#ff6b35] transition-colors group"
                onClick={() => setIsServicesOpen(!isServicesOpen)}
              >
                <div className="flex items-center mb-1">
                  <Settings className="w-5 h-5 group-hover:scale-110 transition-transform" />
                  <ChevronDown className="w-3 h-3 ml-1" />
                </div>
                <span className="text-sm font-medium">Serviços</span>
              </button>

              {isServicesOpen && (
                <div className="absolute top-full left-0 mt-2 w-48 bg-white text-gray-800 rounded-lg shadow-lg py-2 z-50">
                  {services.map((service, index) => (
                    <a key={index} href="#services" className="block px-4 py-2 hover:bg-gray-100 transition-colors text-sm">
                      {service}
                    </a>
                  ))}
                </div>
              )}
            </div>

            <a href="#clients" className="flex flex-col items-center hover:text-[#ff6b35] transition-colors group">
              <Users className="w-5 h-5 mb-1 group-hover:scale-110 transition-transform" />
              <span className="text-sm font-medium">Clientes</span>
            </a>
            <a href="#visa" className="flex flex-col items-center hover:text-[#ff6b35] transition-colors group">
              <FileText className="w-5 h-5 mb-1 group-hover:scale-110 transition-transform" />
              <span className="text-sm font-medium">Vistos</span>
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-blue-700">
            <nav className="flex flex-col space-y-4">
              <a href="#tickets" className="flex flex-col items-center hover:text-[#ff6b35] transition-colors group">
                <Plane className="w-5 h-5 mb-1 group-hover:scale-110 transition-transform" />
                <span className="text-sm font-medium">Passagens</span>
              </a>
              <a href="#destinations" className="flex flex-col items-center hover:text-[#ff6b35] transition-colors group">
                <MapPin className="w-5 h-5 mb-1 group-hover:scale-110 transition-transform" />
                <span className="text-sm font-medium">Destinos</span>
              </a>
              <a
                href="https://peakalika.suncoastusa.com.br/?chave=643FA7F5-DECF-457B-880E-0018D8284198"
                className="flex flex-col items-center hover:text-[#ff6b35] transition-colors group"
              >
                <Castle className="w-5 h-5 mb-1 group-hover:scale-110 transition-transform" />
                <span className="text-sm font-medium">Disney</span>
              </a>
              <a href="#services" className="flex flex-col items-center hover:text-[#ff6b35] transition-colors group">
                <Settings className="w-5 h-5 mb-1 group-hover:scale-110 transition-transform" />
                <span className="text-sm font-medium">Serviços</span>
              </a>
              <a href="#clients" className="flex flex-col items-center hover:text-[#ff6b35] transition-colors group">
                <Users className="w-5 h-5 mb-1 group-hover:scale-110 transition-transform" />
                <span className="text-sm font-medium">Clientes</span>
              </a>
              <a href="#visa" className="flex flex-col items-center hover:text-[#ff6b35] transition-colors group">
                <FileText className="w-5 h-5 mb-1 group-hover:scale-110 transition-transform" />
                <span className="text-sm font-medium">Vistos</span>
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}

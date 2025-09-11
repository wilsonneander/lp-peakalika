"use client"

import { useState, useEffect, useRef } from "react"
import Image from "next/image"
import { X } from 'lucide-react'

interface Message {
  id: number
  text: string
  isBot: boolean
  timestamp: Date
  options?: ServiceOption[]
}

interface ServiceOption {
  id: string
  name: string
  message: string
}

export default function CustomChat() {
  const [isOpen, setIsOpen] = useState(false)
  const [isClosing, setIsClosing] = useState(false)
  const [messages, setMessages] = useState<Message[]>([])
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const services: ServiceOption[] = [
    {
      id: "hospedagem",
      name: "🏨 Hospedagem",
      message:
        "Olá! Gostaria de saber mais sobre hospedagens da Peakalika Turismo. Podem me ajudar com opções de hotéis e pousadas?",
    },
    {
      id: "passagens",
      name: "✈️ Passagens",
      message:
        "Olá! Tenho interesse em passagens aéreas. Podem me passar informações sobre preços e condições de pagamento?",
    },
    {
      id: "pacotes",
      name: "📦 Pacotes",
      message:
        "Olá! Gostaria de conhecer os pacotes completos da Peakalika Turismo com hospedagem, passagens e passeios inclusos.",
    },
    {
      id: "disney",
      name: "🏰 Disney",
      message:
        "Olá! Tenho muito interesse nos pacotes Disney da Peakalika Turismo. Podem me ajudar com ingressos e pacotes exclusivos?",
    },
    {
      id: "cruzeiros",
      name: "🚢 Cruzeiros",
      message:
        "Olá! Gostaria de saber mais sobre os cruzeiros disponíveis. Podem me passar informações sobre destinos e preços?",
    },
    {
      id: "vistos",
      name: "📋 Vistos",
      message:
        "Olá! Preciso de ajuda com assessoria de vistos. Podem me orientar sobre o processo e documentação necessária?",
    },
    {
      id: "seguros",
      name: "🛡️ Seguros",
      message: "Olá! Gostaria de informações sobre seguros de viagem. Podem me explicar as coberturas disponíveis?",
    },
    {
      id: "outros",
      name: "💬 Outros Serviços",
      message: "Olá! Gostaria de saber mais sobre os serviços da Peakalika Turismo. Podem me ajudar?",
    },
  ]

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const addMessage = (text: string, isBot: boolean, options?: ServiceOption[]) => {
    const newMessage: Message = {
      id: Date.now(),
      text,
      isBot,
      timestamp: new Date(),
      options,
    }
    setMessages((prev) => [...prev, newMessage])
  }

  const simulateTyping = (callback: () => void, delay = 1500) => {
    setIsTyping(true)
    setTimeout(() => {
      setIsTyping(false)
      callback()
    }, delay)
  }

  const openChat = () => {
    setIsOpen(true)
    setIsClosing(false)
    if (messages.length === 0) {
      // Mensagem de boas-vindas
      setTimeout(() => {
        addMessage("Olá! 👋 Bem-vindo à Peakalika Turismo!", true)

        simulateTyping(() => {
          addMessage(
            "Somos especialistas em destinos internacionais e estamos aqui para tornar sua viagem dos sonhos realidade! ✈️",
            true,
          )

          simulateTyping(() => {
            addMessage("Como posso te ajudar hoje? Escolha uma das opções abaixo:", true, services)
          }, 1000)
        }, 800)
      }, 500)
    }
  }

  const closeChat = () => {
    setIsClosing(true)
    setTimeout(() => {
      setIsOpen(false)
      setIsClosing(false)
    }, 300) // Duração da animação de fechamento
  }

  const handleServiceClick = (service: ServiceOption) => {
    // Adiciona a mensagem do usuário
    addMessage(service.name, false)

    // Simula resposta do bot
    simulateTyping(() => {
      addMessage(
        "Perfeito! Vou te direcionar para nosso WhatsApp onde nossa equipe especializada poderá te atender melhor! 📱",
        true,
      )

      // Redireciona para WhatsApp após 2 segundos
      setTimeout(() => {
        const phoneNumber = "5541925165995" // Substitua pelo número real
        const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(service.message)}`
        window.open(whatsappUrl, "_blank")
      }, 2000)
    })
  }

  return (
    <>
      {/* Chat Button */}
      <div className="fixed bottom-6 right-6 z-50">
        {!isOpen && (
          <button onClick={openChat} className="relative group">
            {/* Floating animation circles */}
            <div className="absolute inset-0 animate-ping">
              <div className="w-16 h-16 bg-[#FF674A]/30 rounded-full"></div>
            </div>
            <div className="absolute inset-0 animate-pulse delay-75">
              <div className="w-16 h-16 bg-[#FF674A]/20 rounded-full"></div>
            </div>

            {/* Main button */}
            <div className="relative w-16 h-16 bg-gradient-to-br from-[#FF674A] to-[#e55a3d] rounded-full shadow-2xl flex items-center justify-center transition-all duration-300 transform hover:scale-110 hover:shadow-3xl">
              {/* Logo */}
              <div className="w-10 h-10 rounded-full overflow-hidden transition-transform duration-300 group-hover:scale-110">
                <Image
                  src="/images/logo-peakalika.webp"
                  alt="Peakalika Chat"
                  width={40}
                  height={40}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Pulse effect on hover */}
              <div className="absolute inset-0 bg-[#FF674A]/30 rounded-full animate-ping opacity-0 group-hover:opacity-100"></div>
            </div>

            {/* Tooltip */}
            <div className="absolute bottom-full right-0 mb-2 px-3 py-2 bg-gray-800 text-white text-sm rounded-lg shadow-lg whitespace-nowrap transition-all duration-300 transform opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 pointer-events-none">
              Fale conosco!
              <div className="absolute top-full right-4 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-800"></div>
            </div>
          </button>
        )}
      </div>

      {/* Chat Window */}
      {(isOpen || isClosing) && (
        <div 
          className={`fixed bottom-6 right-6 w-80 h-96 bg-white rounded-2xl shadow-2xl z-50 flex flex-col overflow-hidden border border-gray-200 ${
            isClosing 
              ? 'animate-chat-close' 
              : 'animate-chat-open'
          }`}
          style={{
            transformOrigin: 'bottom right'
          }}
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-[#FF674A] to-[#e55a3d] p-4 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-full overflow-hidden">
                <Image
                  src="/images/logo-peakalika.webp"
                  alt="Peakalika"
                  width={40}
                  height={40}
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <h3 className="text-white font-bold text-sm">Peakalika Turismo</h3>
                <p className="text-white/80 text-xs">Online agora</p>
              </div>
            </div>
            <button 
              onClick={closeChat} 
              className="text-white hover:text-white/80 transition-all duration-200 hover:scale-110 hover:rotate-90 p-1 rounded-full hover:bg-white/10"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-50">
            {messages.map((message) => (
              <div key={message.id}>
                <div className={`flex ${message.isBot ? "justify-start" : "justify-end"}`}>
                  <div
                    className={`max-w-xs px-3 py-2 rounded-lg text-sm ${
                      message.isBot ? "bg-white text-gray-800 shadow-sm" : "bg-[#FF674A] text-white"
                    }`}
                  >
                    {message.text}
                  </div>
                </div>

                {/* Service Options */}
                {message.options && (
                  <div className="mt-3 space-y-2">
                    {message.options.map((option) => (
                      <button
                        key={option.id}
                        onClick={() => handleServiceClick(option)}
                        className="block w-full text-left px-3 py-2 bg-white hover:bg-[#FF674A] hover:text-white text-gray-700 text-sm rounded-lg border border-gray-200 transition-all duration-200 hover:shadow-md hover:scale-[1.02]"
                      >
                        {option.name}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {/* Typing indicator */}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-white px-3 py-2 rounded-lg shadow-sm">
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-100"></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-200"></div>
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Footer */}
          <div className="p-3 bg-white border-t border-gray-200">
            <div className="text-center text-xs text-gray-500">Powered by Peakalika Turismo</div>
          </div>
        </div>
      )}

      {/* CSS Animations */}
      <style jsx>{`
  @keyframes chatOpen {
    0% {
      transform: scale(0) translateX(20px) translateY(20px);
      opacity: 0;
    }
    50% {
      transform: scale(1.05) translateX(-2px) translateY(-2px);
      opacity: 0.8;
    }
    100% {
      transform: scale(1) translateX(0) translateY(0);
      opacity: 1;
    }
  }

  @keyframes chatClose {
    0% {
      transform: scale(1) translateX(0) translateY(0);
      opacity: 1;
    }
    50% {
      transform: scale(0.95) translateX(2px) translateY(2px);
      opacity: 0.5;
    }
    100% {
      transform: scale(0) translateX(20px) translateY(20px);
      opacity: 0;
    }
  }

  .animate-chat-open {
    animation: chatOpen 0.3s ease-out forwards;
  }

  .animate-chat-close {
    animation: chatClose 0.3s ease-in forwards;
  }
`}</style>
    </>
  )
}

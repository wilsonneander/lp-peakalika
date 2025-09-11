import Image from "next/image"

export default function DestinationsGrid() {
  const destinations = [
    {
      image: "/placeholder.svg?height=400&width=300",
      title: "EIFFEL / Paris",
      price: "R$1000",
      period: "6 meses",
    },
    {
      image: "/placeholder.svg?height=400&width=300",
      title: "LONDRES / Inglaterra",
      price: "R$1200",
      period: "8 meses",
    },
    {
      image: "/images/rome.webp",
      title: "COLISEU DE ROMA / Itália",
      price: "R$1000",
      period: "6 meses",
    },
    {
      image: "/images/spain.webp",
      title: "PALÁCIO DE CIBELES / Espanha",
      price: "R$1200",
      period: "8 meses",
    },
  ]

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {destinations.map((destination, index) => (
            <div key={index} className="relative group overflow-hidden rounded-lg shadow-lg">
              <div className="aspect-[3/4] relative">
                <Image
                  src={destination.image || "/placeholder.svg"}
                  alt={destination.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
                <div className="absolute bottom-4 left-4 text-white">
                  <h3 className="font-bold text-sm mb-1 uppercase">{destination.title}</h3>
                  <p className="text-[#ff6b35] font-bold text-lg">{destination.price}</p>
                  <p className="text-xs opacity-80">{destination.period}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

import Image from "next/image"

export default function HeroSection() {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background with Disney fireworks */}
      <div className="absolute inset-0 z-0">
        <Image src="/images/disney-fireworks.png" alt="Disney Fireworks" fill className="object-cover" priority />
        <div className="absolute inset-0 bg-black bg-opacity-20"></div>
      </div>
    </section>
  )
}

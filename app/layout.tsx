import type React from "react"
import type { Metadata } from "next"
import { Montserrat } from "next/font/google"
import "./globals.css"
import Script from "next/script"

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  display: "swap",
})

export const metadata: Metadata = {
  title: "Peakalika Turismo - Destinos Internacionais",
  description: "Sua agência de viagens especializada em destinos internacionais, Disney, cruzeiros e muito mais.",
  icons: {
    icon: "/images/favicon.png",
  },
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="icon" href="/images/favicon.png" type="image/png" />
        <link
          rel="stylesheet"
          href="https://static.onertravel.com/widget/search/production/styles.css"
        />
      </head>
      <body className={montserrat.className}>
        {children}

        {/* Script do widget, carregado globalmente uma vez */}
        <Script
          src="https://static.onertravel.com/widget/search/production/widget-befly.js"
          strategy="beforeInteractive"
        />
      </body>
    </html>
  )
}

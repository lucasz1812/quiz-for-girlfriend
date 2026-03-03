import type React from "react"
import type { Metadata } from "next"
import { Manrope } from "next/font/google"
import "./globals.css"

const manrope = Manrope({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-manrope",
})

export const metadata: Metadata = {
  title: "Quiz Romântico - Para Minha Namorada ❤️",
  description: "Um quiz especial cheio de amor e carinho",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR" className={`${manrope.variable} antialiased`}>
      <body className="font-sans">{children}</body>
    </html>
  )
}
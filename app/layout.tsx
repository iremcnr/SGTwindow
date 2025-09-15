import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import "./globals.css"

export const metadata: Metadata = {
  title: "Home - SHIP WINDOWS GLASS TECH | Side Scuttles And Ship Windows",
  description: "Ship Windows Glass Tech - Marine Windows and Glass Solutions",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable} antialiased`}>
        <div className="transition-all duration-300 ease-in-out">{children}</div>
      </body>
    </html>
  )
}

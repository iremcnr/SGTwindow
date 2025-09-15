"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"

export function CookieNotice() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const hasAcceptedCookies = localStorage.getItem("cookies-accepted")
    if (!hasAcceptedCookies) {
      setIsVisible(true)
    }
  }, [])

  const handleAccept = () => {
    localStorage.setItem("cookies-accepted", "true")
    setIsVisible(false)
  }

  if (!isVisible) return null

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-gray-800 text-white p-4 z-50">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-sm">
          We use cookies to ensure that we give you the best experience on our website. If you continue to use this site
          we will assume that you are happy with it.
        </p>
        <Button
          onClick={handleAccept}
          className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 text-sm whitespace-nowrap"
        >
          Ok
        </Button>
      </div>
    </div>
  )
}

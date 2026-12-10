"use client"

import { useEffect } from "react"

// Installs the service worker that keeps the games playable offline.
export default function KidsOffline() {
  useEffect(() => {
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker
        .register("/kids/sw.js", { scope: "/kids/" })
        .catch(() => {})
    }
  }, [])
  return null
}

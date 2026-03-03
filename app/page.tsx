"use client"

import { useState, useRef } from "react"
import RomanticQuiz from "@/components/romantic-quiz"
import FloatingHearts from "@/components/FloatingHearts"

export default function Home() {
  const [started, setStarted] = useState(false)
  const audioRef = useRef<HTMLAudioElement | null>(null)

  const startQuiz = () => {
    if (audioRef.current) {
      audioRef.current.volume = 0.3
      audioRef.current.play().catch(console.log)
    }
    setStarted(true)
  }

  return (
    <>
      <FloatingHearts />

      <audio ref={audioRef} loop>
        <source src="/musica.mp3.mp3" type="audio/mpeg" />
      </audio>

      {!started ? (
        <div className="relative min-h-screen flex flex-col items-center justify-center bg-pink-100">
          <h1 className="text-3xl font-bold text-pink-600 mb-6">
            Tenho uma surpresa para você 💖
          </h1>

          <button
            onClick={startQuiz}
            className="bg-pink-500 hover:bg-pink-600 text-white px-8 py-4 rounded-2xl text-xl shadow-lg transition"
          >
            Começar Nosso Quiz 🎵
          </button>
        </div>
      ) : (
        <RomanticQuiz />
      )}
    </>
  )
}
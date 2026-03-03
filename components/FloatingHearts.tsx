"use client"

export default function FloatingHearts() {
  const hearts = Array.from({ length: 15 })

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-10">
      {hearts.map((_, index) => (
        <span
          key={index}
          className="absolute animate-float"
          style={{
            left: `${Math.random() * 100}%`,
            fontSize: `${Math.random() * 20 + 20}px`,
            animationDuration: `${Math.random() * 5 + 5}s`,
            animationDelay: `${Math.random() * 5}s`,
          }}
        >
          💖
        </span>
      ))}
    </div>
  )
}
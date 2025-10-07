import { motion } from 'framer-motion'
import { useState, MouseEvent } from 'react'

interface Spark {
  id: number
  x: number
  y: number
}

export default function ClickSpark({ children }: { children: React.ReactNode }) {
  const [sparks, setSparks] = useState<Spark[]>([])

  const handleMouseDown = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    const newSpark = { id: Date.now(), x, y }
    setSparks([...sparks, newSpark])

    setTimeout(() => {
      setSparks((prev) => prev.filter((spark) => spark.id !== newSpark.id))
    }, 1000)
  }

  return (
    <div className="relative" onMouseDown={handleMouseDown}>
      {children}
      {sparks.map((spark) => (
        <div
          key={spark.id}
          className="absolute pointer-events-none z-50"
          style={{
            left: spark.x,
            top: spark.y,
          }}
        >
          {Array.from({ length: 12 }).map((_, i) => {
            const angle = (i * 2 * Math.PI) / 12
            return (
              <motion.div
                key={i}
                className="absolute w-3 h-3 rounded-full"
                style={{
                  left: '-6px',
                  top: '-6px',
                  background: 'linear-gradient(135deg, #fbbf24, #f59e0b)',
                  boxShadow: '0 0 10px rgba(251, 191, 36, 0.8)',
                }}
                initial={{
                  x: 0,
                  y: 0,
                  opacity: 1,
                  scale: 1
                }}
                animate={{
                  x: Math.cos(angle) * 60,
                  y: Math.sin(angle) * 60,
                  opacity: 0,
                  scale: 0
                }}
                transition={{
                  duration: 0.6,
                  ease: 'easeOut'
                }}
              />
            )
          })}
        </div>
      ))}
    </div>
  )
}

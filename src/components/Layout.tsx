import { ReactNode, useState, MouseEvent } from 'react'
import { motion } from 'framer-motion'
import Navigation from './Navigation'
import VisitorStats from './VisitorStats'

interface LayoutProps {
  children: ReactNode
}

interface Spark {
  id: number
  x: number
  y: number
}

export default function Layout({ children }: LayoutProps) {
  const [sparks, setSparks] = useState<Spark[]>([])

  const handleClick = (e: MouseEvent<HTMLDivElement>) => {
    const newSpark = { id: Date.now(), x: e.clientX, y: e.clientY }
    setSparks([...sparks, newSpark])

    setTimeout(() => {
      setSparks((prev) => prev.filter((spark) => spark.id !== newSpark.id))
    }, 1000)
  }

  return (
    <div className="min-h-screen flex flex-col" onClick={handleClick}>
      <Navigation />
      <main className="flex-1 container mx-auto px-4 py-8">
        {children}
      </main>
      <footer className="border-t py-6">
        <div className="container mx-auto px-4">
          <VisitorStats />
          <p className="text-center text-sm text-muted-foreground mt-4">
            © 2025 BUSIDE. All rights reserved.
          </p>
        </div>
      </footer>

      {/* Global Click Sparks */}
      {sparks.map((spark) => (
        <div
          key={spark.id}
          className="fixed pointer-events-none z-[9999]"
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

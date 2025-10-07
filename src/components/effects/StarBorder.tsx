import { motion } from 'framer-motion'
import { ReactNode } from 'react'

interface StarBorderProps {
  children: ReactNode
  className?: string
}

export default function StarBorder({ children, className = '' }: StarBorderProps) {
  return (
    <div className={`relative ${className}`}>
      {/* Star particles around the border */}
      {Array.from({ length: 30 }).map((_, i) => {
        const isTopBottom = i % 2 === 0
        const position = (i / 30) * 100
        return (
          <motion.div
            key={i}
            className="absolute w-1.5 h-1.5 pointer-events-none z-20"
            style={{
              left: isTopBottom ? `${position}%` : i % 4 === 0 ? '0%' : '100%',
              top: isTopBottom ? (i % 4 === 0 ? '0%' : '100%') : `${position}%`,
            }}
            animate={{
              scale: [0, 1.2, 0],
              opacity: [0, 0.6, 0],
              rotate: [0, 180, 360],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              delay: (i / 30) * 2,
              ease: 'easeInOut',
            }}
          >
            <div className="w-full h-full bg-blue-400 rounded-full" />
          </motion.div>
        )
      })}

      {/* Animated border */}
      <motion.div
        className="absolute inset-0 rounded-lg overflow-hidden"
      >
        <motion.div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(90deg, transparent, rgba(96, 165, 250, 0.3), transparent)',
            backgroundSize: '200% 100%',
          }}
          animate={{
            backgroundPosition: ['0% 50%', '200% 50%'],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: 'linear',
          }}
        />
        <div className="absolute inset-[2px] bg-background rounded-lg" />
      </motion.div>

      {/* Content */}
      <div className="relative z-10">{children}</div>
    </div>
  )
}

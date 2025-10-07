import { motion } from 'framer-motion'

interface TextRevealProps {
  text: string
  className?: string
  type?: 'slide' | 'scale' | 'rotate' | 'blur' | 'wave'
}

export default function TextReveal({ text, className = '', type = 'slide' }: TextRevealProps) {
  const characters = text.split('')

  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: type === 'wave' ? 0.1 : 0.08,
      },
    },
  }

  // 애니메이션 타입별 variants
  const getChildVariant = () => {
    switch (type) {
      case 'scale':
        return {
          hidden: { opacity: 0, scale: 0 },
          visible: {
            opacity: 1,
            scale: 1,
            transition: {
              type: 'spring',
              damping: 12,
              stiffness: 200,
            },
          },
        }
      case 'rotate':
        return {
          hidden: { opacity: 0, rotateY: 90 },
          visible: {
            opacity: 1,
            rotateY: 0,
            transition: {
              type: 'spring',
              damping: 12,
              stiffness: 100,
            },
          },
        }
      case 'blur':
        return {
          hidden: { opacity: 0, filter: 'blur(10px)' },
          visible: {
            opacity: 1,
            filter: 'blur(0px)',
            transition: {
              duration: 0.4,
            },
          },
        }
      case 'wave':
        return {
          hidden: { y: 0 },
          visible: {
            y: [0, -20, 0],
            transition: {
              duration: 0.6,
              ease: 'easeInOut',
            },
          },
        }
      case 'slide':
      default:
        return {
          hidden: { opacity: 0, y: 20 },
          visible: {
            opacity: 1,
            y: 0,
            transition: {
              type: 'spring',
              damping: 12,
              stiffness: 100,
            },
          },
        }
    }
  }

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="visible"
      className={className}
    >
      {characters.map((char, index) => (
        <motion.span
          key={index}
          variants={getChildVariant()}
          style={{ display: 'inline-block', whiteSpace: char === ' ' ? 'pre' : 'normal' }}
        >
          {char}
        </motion.span>
      ))}
    </motion.div>
  )
}

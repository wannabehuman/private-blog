import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

export default function VisitorStats() {
  const [dailyVisitors, setDailyVisitors] = useState(0)
  const [weeklyVisitors, setWeeklyVisitors] = useState(0)

  useEffect(() => {
    // TODO: API 연동 시 실제 데이터로 교체
    const updateStats = () => {
      setDailyVisitors(Math.floor(Math.random() * 100) + 50)
      setWeeklyVisitors(Math.floor(Math.random() * 500) + 300)
    }

    updateStats()
    const interval = setInterval(updateStats, 60000) // 1분마다 업데이트

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="flex justify-center gap-6 text-xs text-muted-foreground">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center gap-1"
      >
        <span>일일 방문자:</span>
        <motion.span
          key={dailyVisitors}
          initial={{ scale: 1.2, color: 'hsl(var(--primary))' }}
          animate={{ scale: 1, color: 'hsl(var(--muted-foreground))' }}
          className="font-medium"
        >
          {dailyVisitors}
        </motion.span>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="flex items-center gap-1"
      >
        <span>주간 방문자:</span>
        <motion.span
          key={weeklyVisitors}
          initial={{ scale: 1.2, color: 'hsl(var(--primary))' }}
          animate={{ scale: 1, color: 'hsl(var(--muted-foreground))' }}
          className="font-medium"
        >
          {weeklyVisitors}
        </motion.span>
      </motion.div>
    </div>
  )
}

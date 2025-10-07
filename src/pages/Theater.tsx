import { motion } from 'framer-motion'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import TiltedCard from '@/components/effects/TiltedCard'
import { useState, useEffect } from 'react'
import { blogApi, TheaterPerformance } from '@/services/api'

export default function Theater() {
  const [performances, setPerformances] = useState<TheaterPerformance[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchPerformances = async () => {
      try {
        setLoading(true)
        const data = await blogApi.getBusanTheaterPerformances(20)
        setPerformances(data)
      } catch (err) {
        console.error('Failed to fetch performances:', err)
        setError(err instanceof Error ? err.message : 'Failed to fetch performances')
      } finally {
        setLoading(false)
      }
    }

    fetchPerformances()
  }, [])

  if (loading) {
    return (
      <div className="space-y-8">
        <div className="text-center py-12">
          <p className="text-muted-foreground">로딩 중...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="space-y-8">
        <Card>
          <CardHeader>
            <CardTitle>오류가 발생했습니다</CardTitle>
            <CardDescription>{error}</CardDescription>
          </CardHeader>
        </Card>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-4xl font-bold mb-4">🎭 부산 연극 공연</h1>
        <p className="text-muted-foreground">부산 지역 연극 공연 정보 · 총 {performances.length}개</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {performances.length === 0 ? (
          <Card className="col-span-full">
            <CardHeader>
              <CardTitle>공연 정보가 없습니다</CardTitle>
              <CardDescription>
                현재 부산 지역에 예정된 연극 공연이 없습니다.
              </CardDescription>
            </CardHeader>
          </Card>
        ) : (
          performances.map((performance, index) => (
            <motion.div
              key={performance.seq}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * index }}
            >
              <TiltedCard>
                <a
                  href={performance.placeUrl || '#'}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Card className="group cursor-pointer hover:shadow-xl transition-all duration-300 overflow-hidden h-full">
                    {performance.thumbnail && (
                      <div className="relative h-48 overflow-hidden">
                        <img
                          src={performance.thumbnail}
                          alt={performance.title}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                          onError={(e) => {
                            e.currentTarget.style.display = 'none'
                          }}
                        />
                      </div>
                    )}
                    <CardHeader>
                      <CardTitle className="text-lg group-hover:text-primary transition-colors line-clamp-2">
                        {performance.title}
                      </CardTitle>
                      <CardDescription className="space-y-1">
                        <p className="line-clamp-1">📍 {performance.place}</p>
                        <p className="text-xs">
                          📅 {performance.startDate} ~ {performance.endDate}
                        </p>
                      </CardDescription>
                    </CardHeader>
                    {performance.phone && (
                      <CardContent>
                        <p className="text-sm text-muted-foreground">
                          📞 {performance.phone}
                        </p>
                      </CardContent>
                    )}
                  </Card>
                </a>
              </TiltedCard>
            </motion.div>
          ))
        )}
      </motion.div>
    </div>
  )
}

import { motion } from 'framer-motion'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Link } from 'react-router-dom'
import TiltedCard from '@/components/effects/TiltedCard'
import { useState, useEffect } from 'react'
import { blogApi, Post } from '@/services/api'

const categoryNames: Record<string, string> = {
  frontend: '프론트엔드',
  backend: '백엔드',
  tools: '툴',
  ai: 'AI',
  infra: '인프라',
}

export default function Development() {
  const [posts, setPosts] = useState<Post[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        setLoading(true)
        // development 관련 카테고리의 포스트들을 가져옵니다
        const categories = ['frontend', 'backend', 'tools', 'ai', 'infra']
        const allPosts = await Promise.all(
          categories.map(cat => blogApi.getCategoryPosts(cat).catch(() => []))
        )
        setPosts(allPosts.flat())
      } catch (err) {
        console.error('Failed to fetch posts:', err)
        setError(err instanceof Error ? err.message : 'Failed to fetch posts')
      } finally {
        setLoading(false)
      }
    }

    fetchPosts()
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
        <h1 className="text-4xl font-bold mb-4">개발</h1>
        <p className="text-muted-foreground">다양한 개발 분야의 지식과 경험을 공유합니다 · 총 {posts.length}개의 포스트</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {posts.length === 0 ? (
          <Card className="col-span-full">
            <CardHeader>
              <CardTitle>포스트가 없습니다</CardTitle>
              <CardDescription>
                아직 작성된 포스트가 없습니다. 곧 업데이트될 예정입니다!
              </CardDescription>
            </CardHeader>
          </Card>
        ) : (
          posts.map((post, index) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * index }}
            >
              <TiltedCard>
                <Link to={`/post/${post.slug}`}>
                  <Card className="group cursor-pointer hover:shadow-xl transition-all duration-300 overflow-hidden h-full">
                    <CardHeader>
                      <div className="mb-2">
                        <span className="inline-block bg-blue-500 text-white px-3 py-1 rounded-full text-sm">
                          {post.category ? categoryNames[post.category.slug] || post.category.name : ''}
                        </span>
                      </div>
                      <CardTitle className="text-lg group-hover:text-primary transition-colors line-clamp-2">
                        {post.title}
                      </CardTitle>
                      <CardDescription className="line-clamp-2">
                        {post.excerpt}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground">
                        {new Date(post.published_at).toLocaleDateString('ko-KR')}
                      </p>
                    </CardContent>
                  </Card>
                </Link>
              </TiltedCard>
            </motion.div>
          ))
        )}
      </motion.div>
    </div>
  )
}

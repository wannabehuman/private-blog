import { motion } from 'framer-motion'
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Link } from 'react-router-dom'
import TextReveal from '@/components/animations/TextReveal'
import TiltedCard from '@/components/effects/TiltedCard'
import { useEffect, useState } from 'react'
import { blogApi, Post } from '@/services/api'

export default function Home() {
  const [lifePosts, setLifePosts] = useState<Post[]>([])
  const [devPosts, setDevPosts] = useState<Post[]>([])
  const [bandPosts, setBandPosts] = useState<Post[]>([])
  const [theaterPosts, setTheaterPosts] = useState<Post[]>([])
  const [festivalPosts, setFestivalPosts] = useState<Post[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        // 생활 카테고리 (restaurant, music, books) - 1개만 가져오기
        const lifeCategories = ['restaurant', 'music', 'books']
        const lifeData = await Promise.all(
          lifeCategories.map(cat => blogApi.getCategoryPosts(cat, 1).catch(() => []))
        )
        const lifeResult = lifeData.flat().slice(0, 1)
        setLifePosts(lifeResult)

        // 개발 카테고리 - development 전체에서 최신 2개
        const frontResult = await blogApi.getCategoryPosts('frontend', 1).catch(() => [])
        const backResult = await blogApi.getCategoryPosts('backend', 1).catch(() => [])

        setDevPosts([...frontResult, ...backResult])

        // 밴드, 연극, 축제
        const band = await blogApi.getCategoryPosts('band-performance', 3).catch(() => [])
        const theater = await blogApi.getCategoryPosts('theater', 3).catch(() => [])
        const festival = await blogApi.getCategoryPosts('local-festival', 3).catch(() => [])

        setBandPosts(band)
        setTheaterPosts(theater)
        setFestivalPosts(festival)
      } catch (error) {
        console.error('Failed to fetch posts:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchPosts()
  }, [])

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-xl">Loading...</div>
      </div>
    )
  }

  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="text-center py-12">
        <TextReveal
          text="편한대로 쓰려고 만든 블로그"
          type="slide"
          className="text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent"
        />
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.5 }}
          className="text-xl text-muted-foreground"
        >
          즐거운 과몰입 생활
        </motion.p>
      </section>

      {/* Main Grid: Life (left) | Dev (right) */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Left: Life Post - 1개만 크게 */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-3xl font-bold">생활</h2>
            <Link to="/life" className="text-sm text-muted-foreground hover:text-primary">
              더보기 →
            </Link>
          </div>
          {lifePosts.length === 0 ? (
            <Card>
              <CardHeader>
                <CardTitle>아직 포스트가 없습니다</CardTitle>
                <CardDescription>곧 업데이트될 예정입니다!</CardDescription>
              </CardHeader>
            </Card>
          ) : (
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <TiltedCard>
                <Link to={`/post/${lifePosts[0].slug}`}>
                  <Card className="group cursor-pointer hover:shadow-2xl transition-all overflow-hidden">
                    <div className="relative h-[600px] overflow-hidden">
                      <img
                        src={lifePosts[0].image || 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&h=600&fit=crop'}
                        alt={lifePosts[0].title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                      <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                        {lifePosts[0].category && (
                          <span className="inline-block bg-purple-500 px-4 py-2 rounded-full text-sm mb-4">
                            {lifePosts[0].category.name}
                          </span>
                        )}
                        <h3 className="text-4xl font-bold mb-4 line-clamp-2">
                          {lifePosts[0].title}
                        </h3>
                        <p className="text-white/90 line-clamp-3 text-lg">
                          {lifePosts[0].excerpt}
                        </p>
                      </div>
                    </div>
                    <CardHeader className="pt-4">
                      <p className="text-sm text-muted-foreground">
                        {new Date(lifePosts[0].published_at).toLocaleDateString('ko-KR')}
                      </p>
                    </CardHeader>
                  </Card>
                </Link>
              </TiltedCard>
            </motion.div>
          )}
        </div>

        {/* Right: Dev Posts - 2개 */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-3xl font-bold">개발</h2>
            <Link to="/development" className="text-sm text-muted-foreground hover:text-primary">
              더보기 →
            </Link>
          </div>
          {devPosts.length === 0 ? (
            <Card>
              <CardHeader>
                <CardTitle>아직 포스트가 없습니다</CardTitle>
                <CardDescription>곧 업데이트될 예정입니다!</CardDescription>
              </CardHeader>
            </Card>
          ) : (
            <div className="space-y-6">
              {devPosts.map((post, index) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 * index }}
              >
                <TiltedCard>
                  <Link to={`/post/${post.slug}`}>
                    <Card className="group cursor-pointer hover:shadow-xl transition-all overflow-hidden">
                      <div className="grid grid-cols-5 gap-0">
                        <div className="col-span-2 relative h-72 overflow-hidden">
                          <img
                            src={post.image || 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400&h=300&fit=crop'}
                            alt={post.title}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                          />
                        </div>
                        <div className="col-span-3">
                          <CardHeader className="h-full flex flex-col justify-center p-6">
                            <div className="mb-3">
                              {post.category && (
                                <span className="inline-block bg-blue-500 text-white px-3 py-1 rounded-full text-sm">
                                  {post.category.name}
                                </span>
                              )}
                            </div>
                            <CardTitle className="text-2xl group-hover:text-primary line-clamp-2 mb-3">
                              {post.title}
                            </CardTitle>
                            <CardDescription className="line-clamp-4 text-base leading-relaxed">
                              {post.excerpt}
                            </CardDescription>
                            <p className="text-sm text-muted-foreground pt-3">
                              {new Date(post.published_at).toLocaleDateString('ko-KR')}
                            </p>
                          </CardHeader>
                        </div>
                      </div>
                    </Card>
                  </Link>
                </TiltedCard>
              </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Bottom: Band, Theater, Festival - 각각 3개씩 한 줄로 */}
      <section className="space-y-8">
        {/* Band Performance */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold">밴드 공연</h2>
            <Link to="/band-performance" className="text-sm text-muted-foreground hover:text-primary">
              더보기 →
            </Link>
          </div>
          {bandPosts.length === 0 ? (
            <Card>
              <CardHeader>
                <CardTitle>아직 포스트가 없습니다</CardTitle>
                <CardDescription>곧 업데이트될 예정입니다!</CardDescription>
              </CardHeader>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {bandPosts.slice(0, 3).map((post, index) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
              >
                <TiltedCard>
                  <Link to={`/post/${post.slug}`}>
                    <Card className="group cursor-pointer hover:shadow-xl transition-all h-full overflow-hidden">
                      <div className="relative h-56 overflow-hidden">
                        <img
                          src={post.image || 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=800&h=600&fit=crop'}
                          alt={post.title}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                      </div>
                      <CardHeader className="p-6">
                        <CardTitle className="text-xl group-hover:text-primary line-clamp-2 mb-2">
                          {post.title}
                        </CardTitle>
                        <CardDescription className="line-clamp-2 text-base">
                          {post.excerpt}
                        </CardDescription>
                        <p className="text-sm text-muted-foreground pt-3">
                          {new Date(post.published_at).toLocaleDateString('ko-KR')}
                        </p>
                      </CardHeader>
                    </Card>
                  </Link>
                </TiltedCard>
              </motion.div>
              ))}
            </div>
          )}
        </div>

        {/* Theater */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold">연극</h2>
            <Link to="/theater" className="text-sm text-muted-foreground hover:text-primary">
              더보기 →
            </Link>
          </div>
          {theaterPosts.length === 0 ? (
            <Card>
              <CardHeader>
                <CardTitle>아직 포스트가 없습니다</CardTitle>
                <CardDescription>곧 업데이트될 예정입니다!</CardDescription>
              </CardHeader>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {theaterPosts.slice(0, 3).map((post, index) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
              >
                <TiltedCard>
                  <Link to={`/post/${post.slug}`}>
                    <Card className="group cursor-pointer hover:shadow-xl transition-all h-full overflow-hidden">
                      <div className="relative h-56 overflow-hidden">
                        <img
                          src={post.image || 'https://images.unsplash.com/photo-1503095396549-807759245b35?w=800&h=600&fit=crop'}
                          alt={post.title}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                      </div>
                      <CardHeader className="p-6">
                        <CardTitle className="text-xl group-hover:text-primary line-clamp-2 mb-2">
                          {post.title}
                        </CardTitle>
                        <CardDescription className="line-clamp-2 text-base">
                          {post.excerpt}
                        </CardDescription>
                        <p className="text-sm text-muted-foreground pt-3">
                          {new Date(post.published_at).toLocaleDateString('ko-KR')}
                        </p>
                      </CardHeader>
                    </Card>
                  </Link>
                </TiltedCard>
              </motion.div>
              ))}
            </div>
          )}
        </div>

        {/* Local Festival */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold">지역 축제</h2>
            <Link to="/local-festival" className="text-sm text-muted-foreground hover:text-primary">
              더보기 →
            </Link>
          </div>
          {festivalPosts.length === 0 ? (
            <Card>
              <CardHeader>
                <CardTitle>아직 포스트가 없습니다</CardTitle>
                <CardDescription>곧 업데이트될 예정입니다!</CardDescription>
              </CardHeader>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {festivalPosts.slice(0, 3).map((post, index) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
              >
                <TiltedCard>
                  <Link to={`/post/${post.slug}`}>
                    <Card className="group cursor-pointer hover:shadow-xl transition-all h-full overflow-hidden">
                      <div className="relative h-56 overflow-hidden">
                        <img
                          src={post.image || 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800&h=600&fit=crop'}
                          alt={post.title}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                      </div>
                      <CardHeader className="p-6">
                        <CardTitle className="text-xl group-hover:text-primary line-clamp-2 mb-2">
                          {post.title}
                        </CardTitle>
                        <CardDescription className="line-clamp-2 text-base">
                          {post.excerpt}
                        </CardDescription>
                        <p className="text-sm text-muted-foreground pt-3">
                          {new Date(post.published_at).toLocaleDateString('ko-KR')}
                        </p>
                      </CardHeader>
                    </Card>
                  </Link>
                </TiltedCard>
              </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  )
}

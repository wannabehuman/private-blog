import { motion } from 'framer-motion'
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Link } from 'react-router-dom'
import TextReveal from '@/components/animations/TextReveal'
import TiltedCard from '@/components/effects/TiltedCard'
import { useEffect, useState } from 'react'
import { blogApi, Post } from '@/services/api'

// 가짜 데이터 (데이터 없을 때 레이아웃 확인용)
const dummyLifePosts = [
  {
    id: 999991,
    title: '성수동 맛집 탐방',
    slug: 'dummy-1',
    excerpt: '트렌디한 성수동의 숨은 맛집들을 소개합니다. 감성 넘치는 카페부터 맛집까지 성수동의 모든 것을 담았습니다.',
    published_at: '2025-10-07',
    category: { id: 1, name: '맛집', slug: 'restaurant' },
    image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&h=600&fit=crop'
  },
]

const dummyDevPosts = [
  {
    id: 999995,
    title: 'React 18의 새로운 기능들',
    slug: 'dummy-5',
    excerpt: 'Concurrent Rendering과 Automatic Batching 등 React 18의 주요 기능을 살펴봅니다',
    published_at: '2025-10-07',
    category: { id: 4, name: '프론트엔드', slug: 'frontend' },
    image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&h=600&fit=crop'
  },
  {
    id: 999996,
    title: 'Node.js 성능 최적화 팁',
    slug: 'dummy-6',
    excerpt: 'Node.js 애플리케이션의 성능을 향상시키는 실전 기법들',
    published_at: '2025-10-06',
    category: { id: 5, name: '백엔드', slug: 'backend' },
    image: 'https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=800&h=600&fit=crop'
  },
]

const dummyBandPosts = [
  { id: 999997, title: '홍대 라이브 클럽 공연', slug: 'dummy-7', excerpt: '인디 밴드의 열정 넘치는 공연 현장을 직접 체험해보세요', published_at: '2025-10-07', image: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=800&h=600&fit=crop' },
  { id: 999998, title: '재즈 페스티벌 후기', slug: 'dummy-8', excerpt: '서울 재즈 페스티벌에서 만난 감성적인 순간들', published_at: '2025-10-06', image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800&h=600&fit=crop' },
  { id: 999999, title: '버스킹 공연 일정', slug: 'dummy-9', excerpt: '이번 주말 거리에서 만나는 음악의 향연', published_at: '2025-10-05', image: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=800&h=600&fit=crop' },
]

const dummyTheaterPosts = [
  { id: 1000001, title: '뮤지컬 "킹키부츠" 관람 후기', slug: 'dummy-10', excerpt: '감동적인 스토리와 화려한 퍼포먼스가 어우러진 명작', published_at: '2025-10-07', image: 'https://images.unsplash.com/photo-1503095396549-807759245b35?w=800&h=600&fit=crop' },
  { id: 1000002, title: '연극 "햄릿" 현대적 해석', slug: 'dummy-11', excerpt: '현대적으로 재해석한 셰익스피어의 고전', published_at: '2025-10-06', image: 'https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?w=800&h=600&fit=crop' },
  { id: 1000003, title: '대학로 소극장 연극 추천', slug: 'dummy-12', excerpt: '대학로에서 만나는 감성 가득한 작은 공연장', published_at: '2025-10-05', image: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800&h=600&fit=crop' },
]

const dummyFestivalPosts = [
  { id: 1000004, title: '부산 불꽃 축제 2025', slug: 'dummy-13', excerpt: '광안리 해변을 수놓는 환상적인 불꽃놀이', published_at: '2025-10-07', image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800&h=600&fit=crop' },
  { id: 1000005, title: '전주 한옥마을 축제', slug: 'dummy-14', excerpt: '전통과 현대가 어우러진 한국의 문화 축제', published_at: '2025-10-06', image: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=800&h=600&fit=crop' },
  { id: 1000006, title: '서울 빛초롱 축제', slug: 'dummy-15', excerpt: '청계천을 밝히는 수만 개의 아름다운 등불', published_at: '2025-10-05', image: 'https://images.unsplash.com/photo-1520854221256-17451cc331bf?w=800&h=600&fit=crop' },
]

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
        setLifePosts(lifeResult.length > 0 ? lifeResult : dummyLifePosts as any)

        // 개발 카테고리 - development 전체에서 최신 2개
        const devResult = await blogApi.getCategoryPosts('development', 2).catch(() => [])
        setDevPosts(devResult.length > 0 ? devResult : dummyDevPosts as any)

        // 밴드, 연극, 축제
        const band = await blogApi.getCategoryPosts('band-performance', 3).catch(() => [])
        const theater = await blogApi.getCategoryPosts('theater', 3).catch(() => [])
        const festival = await blogApi.getCategoryPosts('local-festival', 3).catch(() => [])

        setBandPosts(band.length > 0 ? band : dummyBandPosts as any)
        setTheaterPosts(theater.length > 0 ? theater : dummyTheaterPosts as any)
        setFestivalPosts(festival.length > 0 ? festival : dummyFestivalPosts as any)
      } catch (error) {
        console.error('Failed to fetch posts:', error)
        // 에러 발생 시 가짜 데이터 사용
        setLifePosts(dummyLifePosts as any)
        setDevPosts(dummyDevPosts as any)
        setBandPosts(dummyBandPosts as any)
        setTheaterPosts(dummyTheaterPosts as any)
        setFestivalPosts(dummyFestivalPosts as any)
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
          {lifePosts.length > 0 && (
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
        </div>

        {/* Theater */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold">연극</h2>
            <Link to="/theater" className="text-sm text-muted-foreground hover:text-primary">
              더보기 →
            </Link>
          </div>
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
        </div>

        {/* Local Festival */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold">지역 축제</h2>
            <Link to="/local-festival" className="text-sm text-muted-foreground hover:text-primary">
              더보기 →
            </Link>
          </div>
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
        </div>
      </section>
    </div>
  )
}

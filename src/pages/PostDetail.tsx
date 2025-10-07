import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import rehypeRaw from 'rehype-raw'
import { blogApi, Post } from '@/services/api'

export default function PostDetail() {
  const { slug } = useParams<{ slug: string }>()
  const [post, setPost] = useState<Post | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchPost = async () => {
      if (!slug) return

      try {
        setLoading(true)
        const data = await blogApi.getPost(slug)
        setPost(data)
      } catch (err) {
        setError(err instanceof Error ? err.message : '게시글을 불러올 수 없습니다.')
      } finally {
        setLoading(false)
      }
    }

    fetchPost()
  }, [slug])

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-xl">Loading...</div>
      </div>
    )
  }

  if (error || !post) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen">
        <h1 className="text-2xl font-bold mb-4">오류가 발생했습니다</h1>
        <p className="text-muted-foreground mb-6">{error}</p>
        <Link to="/" className="text-primary hover:underline">
          홈으로 돌아가기
        </Link>
      </div>
    )
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="max-w-4xl mx-auto px-4 py-8"
    >
      {/* Header */}
      <header className="mb-8 border-b pb-8">
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
          <Link to="/" className="hover:text-primary transition-colors">
            홈
          </Link>
          <span>/</span>
          {post.category && (
            <>
              <Link
                to={`/category/${post.category.slug}`}
                className="hover:text-primary transition-colors"
              >
                {post.category.name}
              </Link>
              <span>/</span>
            </>
          )}
          <span className="text-foreground">{post.title}</span>
        </div>

        <h1 className="text-4xl font-bold mb-4">{post.title}</h1>

        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          {post.user && <span>작성자: {post.user.name}</span>}
          <span>•</span>
          <time dateTime={post.published_at}>
            {new Date(post.published_at).toLocaleDateString('ko-KR', {
              year: 'numeric',
              month: 'long',
              day: 'numeric'
            })}
          </time>
          {post.category && (
            <>
              <span>•</span>
              <Link
                to={`/category/${post.category.slug}`}
                className="hover:text-primary transition-colors"
              >
                {post.category.name}
              </Link>
            </>
          )}
        </div>

        {post.excerpt && (
          <p className="mt-4 text-lg text-muted-foreground italic">
            {post.excerpt}
          </p>
        )}
      </header>

      {/* Content */}
      <div className="prose prose-lg dark:prose-invert max-w-none">
        <ReactMarkdown
          remarkPlugins={[remarkGfm]}
          rehypePlugins={[rehypeRaw]}
          urlTransform={(url) => url}
        >
          {post.content}
        </ReactMarkdown>
      </div>

      {/* Footer */}
      <footer className="mt-12 pt-8 border-t">
        <Link
          to="/"
          className="inline-flex items-center text-primary hover:underline"
        >
          ← 목록으로 돌아가기
        </Link>
      </footer>
    </motion.article>
  )
}

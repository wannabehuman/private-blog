import { motion } from 'framer-motion'
import { useParams, Link } from 'react-router-dom'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { Button } from '@/components/ui/button'

// 임시 마크다운 컨텐츠
const dummyMarkdown = `
# 첫 번째 포스트

이것은 **마크다운**으로 작성된 포스트입니다.

## 코드 예제

\`\`\`javascript
function hello() {
  console.log("Hello, World!");
}
\`\`\`

## 리스트

- 항목 1
- 항목 2
- 항목 3

> 인용문입니다.
`

export default function Post() {
  const { category, postId } = useParams()

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-4xl mx-auto space-y-6"
    >
      <Link to={`/${category}`}>
        <Button variant="ghost" className="mb-4">
          ← 목록으로 돌아가기
        </Button>
      </Link>

      <article className="prose prose-slate dark:prose-invert max-w-none">
        <ReactMarkdown remarkPlugins={[remarkGfm]}>
          {dummyMarkdown}
        </ReactMarkdown>
      </article>

      <div className="pt-8 border-t">
        <p className="text-sm text-muted-foreground">
          포스트 ID: {postId} | 카테고리: {category}
        </p>
      </div>
    </motion.div>
  )
}

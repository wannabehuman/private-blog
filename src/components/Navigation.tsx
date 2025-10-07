import { Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useState } from 'react'
import { cn } from '@/lib/utils'

const menuItems = [
  { name: '홈', path: '/' },
  {
    name: '개발',
    path: '/development',
    submenu: [
      { name: '프론트', path: '/development/frontend' },
      { name: '백엔드', path: '/development/backend' },
      { name: '툴', path: '/development/tools' },
      { name: 'AI', path: '/development/ai' },
      { name: '인프라', path: '/development/infra' },
    ],
  },
  {
    name: '생활',
    path: '/life',
    submenu: [
      { name: '맛집', path: '/life/restaurant' },
      { name: '음악', path: '/life/music' },
      { name: '도서', path: '/life/books' },
    ],
  },
  { name: '밴드 공연', path: '/band-performance' },
  { name: '연극', path: '/theater' },
  { name: '지역 축제', path: '/local-festival' },
]

export default function Navigation() {
  const location = useLocation()
  const [hoveredItem, setHoveredItem] = useState<string | null>(null)

  return (
    <nav className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          <Link to="/" className="text-xl font-bold">
            BUSIDE
          </Link>

          <div className="hidden md:flex items-center space-x-1">
            {menuItems.map((item) => (
              <div
                key={item.name}
                className="relative group"
                onMouseEnter={() => setHoveredItem(item.name)}
                onMouseLeave={() => setHoveredItem(null)}
              >
                <Link
                  to={item.path}
                  className={cn(
                    "px-4 py-2 rounded-md transition-colors relative",
                    location.pathname === item.path ||
                    (item.submenu && location.pathname.startsWith(item.path))
                      ? "text-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {item.name}
                  {(location.pathname === item.path ||
                    (item.submenu && location.pathname.startsWith(item.path))) && (
                    <motion.div
                      layoutId="activeTab"
                      className="absolute inset-0 bg-muted rounded-md -z-10"
                      transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                    />
                  )}
                </Link>

                {item.submenu && hoveredItem === item.name && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="absolute top-full left-0 pt-2 w-40"
                  >
                    <div className="bg-popover border rounded-md shadow-lg overflow-hidden">
                      {item.submenu.map((subItem) => (
                        <Link
                          key={subItem.name}
                          to={subItem.path}
                          className="block px-4 py-2 text-sm hover:bg-accent transition-colors"
                        >
                          {subItem.name}
                        </Link>
                      ))}
                    </div>
                  </motion.div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </nav>
  )
}

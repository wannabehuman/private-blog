// 빈 문자열이면 상대 경로 사용 (같은 도메인)
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || ''

export interface Category {
  id: number
  name: string
  slug: string
  parent_id: number | null
  order: number
  children?: Category[]
  posts?: Post[]
}

export interface User {
  id: number
  name: string
  email: string
}

export interface Post {
  id: number
  title: string
  slug: string
  content: string
  excerpt: string
  published: boolean
  published_at: string
  user_id: number
  category_id: number
  user?: User
  category?: Category
  image?: string | null
  created_at: string
  updated_at: string
}

export interface PaginatedPosts {
  current_page: number
  data: Post[]
  first_page_url: string
  from: number
  last_page: number
  last_page_url: string
  links: Array<{
    url: string | null
    label: string
    active: boolean
  }>
  next_page_url: string | null
  path: string
  per_page: number
  prev_page_url: string | null
  to: number
  total: number
}

export interface ApiResponse<T> {
  success: boolean
  data: T
  message?: string
}

export interface TheaterPerformance {
  seq: string
  title: string
  place: string
  realmName: string
  area: string
  thumbnail: string
  gpsX: string
  gpsY: string
  phone: string
  placeUrl: string
  startDate: string
  endDate: string
}

class BlogApi {
  private baseUrl: string

  constructor(baseUrl: string) {
    this.baseUrl = baseUrl
  }

  private async request<T>(endpoint: string): Promise<T> {
    const response = await fetch(`${this.baseUrl}${endpoint}`)

    if (!response.ok) {
      throw new Error(`API Error: ${response.statusText}`)
    }

    const result: ApiResponse<T> = await response.json()

    if (!result.success) {
      throw new Error(result.message || 'API request failed')
    }

    return result.data
  }

  // 카테고리 관련
  async getCategories(): Promise<Category[]> {
    return this.request<Category[]>('/manage/public/api/categories')
  }

  async getCategory(slug: string): Promise<Category> {
    return this.request<Category>(`/manage/public/api/categories/${slug}`)
  }

  async getCategoryPosts(slug: string, limit?: number): Promise<Post[]> {
    const url = `/manage/public/api/categories/${slug}/posts${limit ? `?limit=${limit}` : ''}`
    return this.request<Post[]>(url)
  }

  // 게시글 관련
  async getPosts(params?: { category_slug?: string; per_page?: number; page?: number }): Promise<PaginatedPosts> {
    const queryParams = new URLSearchParams()

    if (params?.category_slug) queryParams.append('category_slug', params.category_slug)
    if (params?.per_page) queryParams.append('per_page', params.per_page.toString())
    if (params?.page) queryParams.append('page', params.page.toString())

    const url = `/manage/public/api/posts${queryParams.toString() ? `?${queryParams}` : ''}`
    return this.request<PaginatedPosts>(url)
  }

  async getPost(slug: string): Promise<Post> {
    return this.request<Post>(`/manage/public/api/posts/${slug}`)
  }

  async getRecentPosts(limit: number = 5): Promise<Post[]> {
    return this.request<Post[]>(`/manage/public/api/posts/recent?limit=${limit}`)
  }

  // 메인 페이지용 - 여러 카테고리의 포스트를 한 번에 가져오기
  async getHomePosts(): Promise<{ [key: string]: Post[] }> {
    return this.request<{ [key: string]: Post[] }>('/manage/public/api/posts/home')
  }

  // 카테고리 그룹별 포스트 (development, life 등)
  async getCategoryGroupPosts(group: string, limit?: number): Promise<Post[]> {
    const url = `/manage/public/api/posts/by-group/${group}${limit ? `?limit=${limit}` : ''}`
    return this.request<Post[]>(url)
  }

  // 이미지 업로드
  async uploadImage(file: File): Promise<{ url: string; filename: string }> {
    const formData = new FormData()
    formData.append('image', file)

    const response = await fetch(`${this.baseUrl}/manage/public/api/upload/image`, {
      method: 'POST',
      body: formData,
    })

    if (!response.ok) {
      throw new Error(`Upload Error: ${response.statusText}`)
    }

    const result: ApiResponse<{ url: string; filename: string }> = await response.json()

    if (!result.success) {
      throw new Error(result.message || 'Image upload failed')
    }

    return result.data
  }

  // 이미지 삭제
  async deleteImage(filename: string): Promise<void> {
    const response = await fetch(`${this.baseUrl}/manage/public/api/delete/image`, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ filename }),
    })

    if (!response.ok) {
      throw new Error(`Delete Error: ${response.statusText}`)
    }

    const result: ApiResponse<null> = await response.json()

    if (!result.success) {
      throw new Error(result.message || 'Image delete failed')
    }
  }

  // 부산 지역 연극 공연 정보 조회
  async getBusanTheaterPerformances(numOfRows: number = 10, pageNo: number = 1): Promise<TheaterPerformance[]> {
    const url = `/manage/public/api/performances/theater/busan?numOfRows=${numOfRows}&pageNo=${pageNo}`
    return this.request<TheaterPerformance[]>(url)
  }
}

export const blogApi = new BlogApi(API_BASE_URL)

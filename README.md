# Private Blog

개발, 생활, 문화 공연 정보를 담은 개인 블로그입니다.

## 🎯 주요 기능

- **마크다운 기반 블로그 포스팅**
  - 실시간 마크다운 렌더링
  - 카테고리별 포스트 관리

- **동적 콘텐츠**
  - 부산 지역 연극/뮤지컬 공연 정보 (KCISA API 연동)
  - 카테고리별 최신 포스트 자동 표시
  - 반응형 디자인

- **인터랙티브 UI/UX**
  - Framer Motion 애니메이션
  - 3D Tilt 효과

## 🛠 기술 스택

### Frontend
- **React 18** - UI 프레임워크
- **TypeScript** - 타입 안정성
- **Vite** - 빌드 도구
- **React Router v7** - 클라이언트 사이드 라우팅
- **Tailwind CSS** - 유틸리티 CSS 프레임워크
- **Framer Motion** - 애니메이션 라이브러리
- **React Markdown** - 마크다운 렌더링

### Backend (Laravel)
- **Laravel 11** - PHP 프레임워크
- **MySQL** - 데이터베이스
- **KCISA API** - 공연 정보 API

## 📁 프로젝트 구조

```
private-blog/
├── src/
│   ├── components/
│   │   ├── animations/      # 애니메이션 컴포넌트
│   │   └── effects/         # 효과 컴포넌트 (Tilt 등)
│   ├── pages/
│   │   ├── Home.tsx         # 메인 페이지
│   │   ├── Development.tsx  # 개발 카테고리
│   │   ├── Life.tsx         # 생활 카테고리
│   │   ├── Theater.tsx      # 연극 공연 정보
│   │   ├── PostDetail.tsx   # 포스트 상세
│   │   └── ...
│   ├── services/
│   │   └── api.ts           # API 통신 로직
│   └── App.tsx              # 라우팅 설정
├── public/
└── ...
```

## 🚀 시작하기

### 환경 변수 설정

`.env` 파일 생성:
```bash
# API 설정 (상대 경로 사용 시 비워둠)
VITE_API_BASE_URL=
```

### 설치

```bash
npm install
```

### 개발 서버 실행

```bash
npm run dev
```

### 빌드

```bash
npm run build
```

### 프리뷰

```bash
npm run preview
```

## 📋 카테고리 구조

### 개발 (Development)
- 프론트엔드 (frontend)
- 백엔드 (backend)
- 인프라 (infra)
- 툴 (tools)
- AI (ai)

### 생활 (Life)
- 맛집 (restaurant)
- 음악 (music)
- 도서 (books)

### 공연/문화
- 밴드 공연 (band-performance)
- 연극 (theater) - KCISA API 연동
- 지역 축제 (local-festival)

## 🔌 API 엔드포인트

### Laravel 백엔드 API

**카테고리 관련:**
- `GET /manage/public/api/categories` - 전체 카테고리 조회
- `GET /manage/public/api/categories/{slug}` - 특정 카테고리 조회
- `GET /manage/public/api/categories/{slug}/posts` - 카테고리별 포스트 조회

**포스트 관련:**
- `GET /manage/public/api/posts` - 포스트 목록 (페이지네이션)
- `GET /manage/public/api/posts/{slug}` - 포스트 상세
- `GET /manage/public/api/posts/recent?limit={n}` - 최신 포스트

**공연 정보:**
- `GET /manage/public/api/performances/theater/busan` - 부산 연극 공연 정보

**이미지 업로드:**
- `POST /manage/public/api/upload/image` - 이미지 업로드
- `DELETE /manage/public/api/delete/image` - 이미지 삭제

## 🎨 주요 라이브러리

### UI/UX
- `@tailwindcss/typography` - 마크다운 스타일링
- `tailwindcss-animate` - Tailwind 애니메이션
- `framer-motion` - 고급 애니메이션
- `class-variance-authority` - 컴포넌트 variant 관리

### 마크다운
- `react-markdown` - 마크다운 렌더링
- `remark-gfm` - GitHub Flavored Markdown
- `rehype-raw` - HTML in Markdown 지원

## 📝 마크다운 작성 가이드

포스트는 마크다운 형식으로 작성됩니다:

```markdown
# 제목

## 부제목

- 리스트 항목
- 리스트 항목

![이미지](image-url)

코드 블록도 지원됩니다.
```

### Apache .htaccess (프로덕션)

React SPA 라우팅 지원:
```apache
RewriteEngine On
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule . index.html [L]
```

## 📦 배포

### 빌드
```bash
npm run build
```

빌드된 파일은 `dist/` 폴더에 생성됩니다.

### 서버 배포
`dist/` 폴더의 내용을 웹 서버에 업로드합니다.

## 🤝 기여

개인 프로젝트입니다.

## 📄 라이선스

Private

## 👤 작성자

rockdev.co.kr

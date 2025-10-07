import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Development from './pages/Development'
import Life from './pages/Life'
import BandPerformance from './pages/BandPerformance'
import Theater from './pages/Theater'
import LocalFestival from './pages/LocalFestival'
import PostList from './pages/PostList'
import Post from './pages/Post'
import PostDetail from './pages/PostDetail'
import { ImageUploadPage } from './pages/ImageUploadPage'

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/post/:slug" element={<PostDetail />} />
          <Route path="/development" element={<Development />} />
          <Route path="/development/:category" element={<PostList />} />
          <Route path="/development/:category/:postId" element={<Post />} />
          <Route path="/life" element={<Life />} />
          <Route path="/life/:category" element={<PostList />} />
          <Route path="/life/:category/:postId" element={<Post />} />
          <Route path="/band-performance" element={<BandPerformance />} />
          <Route path="/theater" element={<Theater />} />
          <Route path="/local-festival" element={<LocalFestival />} />
          <Route path="/upload" element={<ImageUploadPage />} />
        </Routes>
      </Layout>
    </Router>
  )
}

export default App

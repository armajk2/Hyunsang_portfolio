import React, { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import './styles/global.css';
import './styles/markdown.css';

// Context & Data
import { LanguageProvider } from './context/LanguageContext';

// Components
import Header from './components/Header';
import Footer from './components/Footer';
import GridVisualizer from './components/GridVisualizer';

// Pages
import Works from './pages/Works';
import Blog from './pages/Blog';
import WorkDetail from './pages/WorkDetail';
import BlogDetail from './pages/BlogDetail';
import About from './pages/About';
import Home from './pages/Home';

/* --- 00. Scroll To Top 기능 컴포넌트 --- */
const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    // 페이지 경로(pathname)가 바뀔 때마다 스크롤을 맨 위(0, 0)로 보냅니다.
    window.scrollTo(0, 0);
  }, [pathname]);

  return null; // 화면에 아무것도 렌더링하지 않습니다.
};

function App() {
  return (
    <LanguageProvider>
      <div className="portfolio">
        {/* 모든 페이지 전환 시 스크롤을 초기화하기 위해 최상단에 배치합니다. */}
        <ScrollToTop />

        {/* 공통 UI: 헤더, 그리드 가이드 */}
        <Header />
        <GridVisualizer />

        {/* 메인 콘텐츠 */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/about" element={<About />} />
          <Route path="/works" element={<Works />} />

          {/* 상세 페이지 (마크다운 기반) */}
          <Route path="/work/:id" element={<WorkDetail />} />
          <Route path="/blog/:id" element={<BlogDetail />} />
        </Routes>

        {/* 공통 UI: 푸터 */}
        <Footer />
      </div>
    </LanguageProvider>
  );
}

export default App;
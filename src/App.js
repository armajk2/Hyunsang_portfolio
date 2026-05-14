import React from 'react';
import { Routes, Route } from 'react-router-dom';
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

function App() {
  return (
    /* 1. 최상단을 LanguageProvider로 감싸 모든 컴포넌트가 다국어 기능을 쓰게 합니다. */
    <LanguageProvider>
      <div className="portfolio">
        {/* 2. 공통 UI: 헤더, 그리드 가이드 */}
        <Header />
        <GridVisualizer />

        {/* 3. 메인 콘텐츠: 라우터 중복을 막기 위해 여기서 <Router> 태그는 쓰지 않습니다. */}
        <Routes>
          {/* 메인 리스트 페이지 */}
          <Route path="/" element={<Home />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/about" element={<About />} />
          <Route path="/works" element={<Works />} />

          {/* 상세 페이지 (마크다운 기반) */}
          <Route path="/work/:id" element={<WorkDetail />} />
          <Route path="/blog/:id" element={<BlogDetail />} />

        </Routes>

        {/* 4. 공통 UI: 푸터 (Contact 정보) */}
        <Footer />
      </div>
    </LanguageProvider>
  );
}

export default App;
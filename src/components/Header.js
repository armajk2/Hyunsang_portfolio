import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { motion, AnimatePresence } from 'framer-motion';

const Header = () => {
  const location = useLocation();
  const { lang, setLang } = useLanguage();
  const [isSheetOpen, setIsSheetOpen] = useState(false);

  const menuItems = [
    { name: 'Works', path: '/works' },
    { name: 'Blog', path: '/blog' },
    { name: 'About', path: '/about' }
  ];

  const languages = [
    { code: 'ko', display: 'KO' },
    { code: 'en', display: 'EN' },
    { code: 'ja', display: 'JA' }
  ];

const getActiveMenuName = () => {
  // 1. 정확히 '/' 일 때는 'Home' 혹은 빈 값을 반환하여 Works와 분리합니다.
  if (location.pathname === '/') return 'Home'; 
  
  // 2. /works 로 시작하는 경로만 'Works'로 인식합니다.
  if (location.pathname.startsWith('/works')) return 'Works';
  
  // 3. 나머지는 기존과 동일하게 유지합니다.
  if (location.pathname.startsWith('/blog')) return 'Blog';
  if (location.pathname === '/about') return 'About';
  
  return 'Menu';
};

  // 페이지 이동 시 시트 닫기
  useEffect(() => {
    setIsSheetOpen(false);
  }, [location]);

  return (
    <header className="layout-container main-header">
      {/* 1. 로고: 웹과 모바일 공통 */}
      <div className="header-logo-container">
        <Link to="/" className="logo-link">
          <span className="nav-title">Hyunsang Jeong</span>
        </Link>
      </div>

      {/* 2. 네비게이션 컨테이너 */}
      <nav className="header-nav-container">
        
        {/* [모바일 전용: 바텀 시트 시스템] 
            CSS에서 .mobile-only { display: block !important; } 설정을 통해 노출 확인 */}
        <div className="header-nav-mobile mobile-only">
          {/* 트리거 버튼: 화면 좌측 하단에 고정됨 */}
          <button 
            className="mobile-bottom-trigger"
            onClick={() => setIsSheetOpen(true)}
          >
            {getActiveMenuName().toUpperCase()}
          </button>

          <AnimatePresence>
            {isSheetOpen && (
              <>
                {/* 배경 블러 오버레이: Reset 컨셉 */}
                <motion.div 
                  className="sheet-overlay"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setIsSheetOpen(false)}
                />

                {/* 바텀 시트 본체: image_2b3e78.jpg 스타일 */}
                <motion.div 
                  className="bottom-sheet"
                  initial={{ y: "100%" }}
                  animate={{ y: "0%" }}
                  exit={{ y: "100%" }}
                  transition={{ type: "spring", damping: 25, stiffness: 200 }}
                >
                  <div className="sheet-handle" /> {/* 상단 핸들 바 */}
                  
                  <div className="sheet-content">
                    {/* 카테고리 섹션 */}
                    <div className="sheet-section">
                      <ul className="sheet-menu-list">
                        {menuItems.map((item) => (
                          <li key={item.name}>
                            <Link 
                              to={item.path} 
                              className={location.pathname === item.path ? 'active' : ''}
                            >
                              {item.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* 언어 선택 섹션 */}
                    <div className="sheet-section">
  <ul className="sheet-lang-icon-list">
    {languages.map((l) => (
      <li key={l.code}>
        <button 
          onClick={() => setLang(l.code)}
          className={`lang-icon-btn ${lang === l.code ? 'is-active' : ''}`}
        >
          {l.display}
        </button>
      </li>
    ))}
  </ul>
</div>
                  </div>
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>

        {/* [웹/태블릿 전용: 기존 리스트 유지] */}
        <div className="header-nav-pc pc-only">
          <ul className="header-nav-list">
            {menuItems.map((item) => (
              <li key={item.name}>
                <Link 
                  to={item.path} 
                  className={`braun-nav-link ${getActiveMenuName() === item.name ? 'active' : ''}`}
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
          
          <ul className="header-lang-list">
            {languages.map((l, idx) => (
              <React.Fragment key={l.code}>
                <li>
                  <button 
                    onClick={() => setLang(l.code)}
                    className={`lang-btn ${lang === l.code ? 'is-active' : ''}`}
                  >
                    {l.display}
                  </button>
                </li>
                {idx < languages.length - 1 && <span className="lang-divider">/</span>}
              </React.Fragment>
            ))}
          </ul>
        </div>
      </nav>
    </header>
  );
};

export default Header;
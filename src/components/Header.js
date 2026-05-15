import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { motion, AnimatePresence } from 'framer-motion';

const Header = () => {
  const location = useLocation();
  const { lang, setLang } = useLanguage();
  const [isMenuOpen, setIsMenuOpen] = useState(false); // 시트에서 메뉴(Menu)로 명칭 변경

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
    if (location.pathname === '/') return 'Home'; 
    if (location.pathname.startsWith('/works')) return 'Works';
    if (location.pathname.startsWith('/blog')) return 'Blog';
    if (location.pathname === '/about') return 'About';
    return 'Menu';
  };

  // 페이지 이동 시 메뉴 닫기
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location]);

  // 메뉴 열릴 때 바디 스크롤 방지 (선택 사항)
useEffect(() => {
  if (isMenuOpen) {
    // 배경 스크롤 완전히 차단
    document.body.style.overflow = 'hidden';
    document.body.style.height = '100%';
    document.body.style.touchAction = 'none'; // 터치 이벤트 전파 방지
  } else {
    // 다시 복구
    document.body.style.overflow = 'unset';
    document.body.style.height = 'unset';
    document.body.style.touchAction = 'unset';
  }
}, [isMenuOpen]);

  return (
    <header className="layout-container main-header">
      {/* 1. 로고 */}
      <div className="header-logo-container">
        <Link to="/" className="logo-link">
          <span className="nav-title">Hyunsang Jeong</span>
        </Link>
      </div>

      {/* 2. 네비게이션 컨테이너 */}
      <nav className="header-nav-container">
        
        {/* [모바일 전용: 햄버거 & 풀스크린 메뉴] */}
        <div className="header-nav-mobile mobile-only">
          {/* 햄버거 트리거: 우측 상단 고정 */}
          <button 
            className={`hamburger-trigger ${isMenuOpen ? 'is-active' : ''}`}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle Menu"
          >
            <span className="burger-line"></span>
            <span className="burger-line"></span>
          </button>

          <AnimatePresence>
  {isMenuOpen && (
    <motion.div 
      className="full-screen-menu"
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* 새로운 독립 닫기 버튼 */}
      <button 
        className="menu-close-trigger" 
        onClick={() => setIsMenuOpen(false)}
        aria-label="Close Menu"
      >
        <span className="close-line"></span>
        <span className="close-line"></span>
      </button>

      <div className="menu-content">
        <ul className="menu-list">
          {menuItems.map((item) => (
            <li key={item.name}>
              <Link 
                to={item.path} 
                className={location.pathname.startsWith(item.path) ? 'active' : ''}
              >
                {item.name.toUpperCase()}
              </Link>
            </li>
          ))}
        </ul>

        <div className="menu-footer">
          <ul className="menu-lang-list">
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
  )}
</AnimatePresence>
        </div>

        {/* [웹/태블릿 전용: 기존 유지] */}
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
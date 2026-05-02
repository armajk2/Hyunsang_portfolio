import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

const Header = () => {
  const location = useLocation();
  const { lang, setLang } = useLanguage();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLangOpen, setIsLangOpen] = useState(false);

  const menuItems = [
    { name: 'Works', path: '/' },
    { name: 'Blog', path: '/blog' },
    { name: 'About', path: '/about' }
  ];

  const languages = [
    { code: 'ko', display: 'KO' },
    { code: 'en', display: 'EN' },
    { code: 'ja', display: 'JA' }
  ];

  const getActiveMenuName = () => {
    if (location.pathname === '/' || location.pathname.startsWith('/work')) return 'Works';
    if (location.pathname.startsWith('/blog')) return 'Blog';
    if (location.pathname === '/about') return 'About';
    return 'Menu';
  };

  useEffect(() => {
    const closeAll = () => { setIsMenuOpen(false); setIsLangOpen(false); };
    window.addEventListener('click', (e) => {
      if (!e.target.closest('.dropdown-wrapper')) closeAll();
    });
  }, []);

  return (
    <header className="layout-container main-header">
      {/* 1. 로고 (웹: span 6 / 모바일: span 2) */}
      <div className="header-logo-container">
        <Link to="/" className="logo-link">
          <span className="nav-title">Hyunsang Jeong</span>
        </Link>
      </div>

      {/* 2. 네비게이션 */}
      <nav className="header-nav-container">
        
        {/* [모바일 전용 시스템] */}
        <div className="header-nav-mobile mobile-only">
          <div className="dropdown-wrapper section-dropdown">
            <button 
              className={`dropdown-trigger ${isMenuOpen ? 'is-active' : ''}`}
              onClick={(e) => { e.stopPropagation(); setIsMenuOpen(!isMenuOpen); setIsLangOpen(false); }}
            >
              {getActiveMenuName()}
            </button>
            {isMenuOpen && (
              <ul className="dropdown-menu">
                {menuItems.map((item) => (
                  <li key={item.name}>
                    <Link to={item.path} onClick={() => setIsMenuOpen(false)}>{item.name}</Link>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="dropdown-wrapper lang-dropdown">
            <button 
              className={`dropdown-trigger ${isLangOpen ? 'is-active' : ''}`}
              onClick={(e) => { e.stopPropagation(); setIsLangOpen(!isLangOpen); setIsMenuOpen(false); }}
            >
              {lang.toUpperCase()}
            </button>
            {isLangOpen && (
              <ul className="dropdown-menu">
                {languages.map((l) => (
                  <li key={l.code}>
                    <button onClick={() => { setLang(l.code); setIsLangOpen(false); }}>{l.display}</button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {/* [웹 전용 리스트] */}
        <div className="header-nav-pc pc-only">
          <ul className="header-nav-list">
            {menuItems.map((item) => (
              <li key={item.name}>
                <Link to={item.path} className={`braun-nav-link ${getActiveMenuName() === item.name ? 'active' : ''}`}>
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
          
          {/* 웹 언어 리스트: 나열형 & 선택 시 Bold */}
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
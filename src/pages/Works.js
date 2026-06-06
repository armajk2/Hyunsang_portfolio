import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { worksData } from '../data/worksData';
import WorkCard from '../components/WorkCard';

// 카테고리 활성화 시 언더라인 및 활성 상태 컬러 매칭용 시스템
const CATEGORY_COLORS = {
    'IDENTITY': '#FF6B6B',
    'GRAPHIC': '#F5A623',
    'DIGITAL': '#4A90E2',
    'MOTION': '#01886b',
    'DEFAULT': '#000000'
};

const Works = () => {
    // 세션 스토리지에서 마지막으로 선택한 필터 복원
    const [selectedFilters, setSelectedFilters] = useState(() => {
        const savedFilter = sessionStorage.getItem('selected_portfolio_filter');
        return savedFilter ? [savedFilter] : [];
    });

    const navigationCategories = ['ALL', 'IDENTITY', 'GRAPHIC', 'DIGITAL', 'MOTION'];

    useEffect(() => {
        const savedFilter = sessionStorage.getItem('selected_portfolio_filter');
        if (savedFilter) {
            setSelectedFilters([savedFilter]);
        }
    }, []);

    const toggleFilter = (cat) => {
        // 카테고리 클릭 시 화면 최상단 복귀
        window.scrollTo({ top: 0, behavior: 'auto' });

        if (cat === 'ALL') {
            setSelectedFilters([]);
            sessionStorage.removeItem('selected_portfolio_filter');
            return;
        }

        setSelectedFilters(prev => {
            if (prev.includes(cat)) {
                sessionStorage.removeItem('selected_portfolio_filter');
                return [];
            } else {
                sessionStorage.setItem('selected_portfolio_filter', cat);
                return [cat];
            }
        });
    };

    const currentActive = selectedFilters.length === 0 ? 'ALL' : selectedFilters[0];

    const filteredWorks = selectedFilters.length === 0
        ? worksData
        : worksData.filter(work => selectedFilters.includes(work.category));

    return (
        <main className="layout-container">
            {/* 필터 네비게이션 바 */}
            <nav className="filter-nav">
                {
                    navigationCategories.map((cat) => {
                        const isActive = currentActive === cat;
                        // 활성화 상태일 때 씌워줄 고유 도메인 컬러 매칭
                        const activeColor = cat === 'ALL' ? '#000000' : (CATEGORY_COLORS[cat] || CATEGORY_COLORS['DEFAULT']);

                        return (
                            <button 
                                key={cat} 
                                onClick={() => toggleFilter(cat)}
                                className={`filter-btn ${isActive ? 'active' : ''}`}
                                // 💡 인라인 컬러 값은 활성화 상태일 때만 스타일을 부여하고, 
                                // 비활성 상태일 때는 undefined로 비워두어 외부 CSS 파일의 :hover 컬러가 자연스럽게 먹히도록 열어둡니다.
                                style={{ color: isActive ? activeColor : undefined }}
                            >
                                {/* 마우스 호버 시 자간이 부드럽게 늘어나는 프레임 모션 스팬 */}
                                <motion.span
                                    whileHover={{ letterSpacing: '0.08em' }}
                                    transition={{ duration: 0.15 }}
                                >
                                    {cat}
                                </motion.span>

                                {/* 💡 슬라이딩 언더라인 (자석 밑줄 효과) */}
                                {isActive && (
                                    <motion.div
                                        layoutId="activeUnderline"
                                        className="active-line"
                                        style={{ backgroundColor: activeColor }}
                                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                                    />
                                )}
                            </button>
                        );
                    })
                }
            </nav>

            {/* 카드 리스트 래퍼 영역 */}
            <div className="works-wrapper">
                {
                    filteredWorks.map((work) => (
                        <WorkCard 
                            key={work.id} 
                            work={work} 
                            selectedFilters={selectedFilters} 
                            categoryColors={CATEGORY_COLORS}
                        />
                    ))
                }
            </div>
        </main>
    );
};

export default Works;
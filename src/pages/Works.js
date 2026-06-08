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
    <nav className="filter-nav">
        {
            navigationCategories.map((cat) => {
                const isActive = currentActive === cat;
                const activeColor = cat === 'ALL' ? '#000000' : (CATEGORY_COLORS[cat] || CATEGORY_COLORS['DEFAULT']);

                return (
                    <button 
                        key={cat} 
                        onClick={() => toggleFilter(cat)}
                        className={`filter-btn ${isActive ? 'active' : ''}`}
                        style={{ color: isActive ? activeColor : undefined }}
                    >
                        {cat}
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
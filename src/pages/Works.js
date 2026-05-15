import React, {useState} from 'react';
import {worksData} from '../data/worksData';
import WorkCard from '../components/WorkCard';

// 1. 카테고리별 고유 색상 정의 (현상님의 디자인 가이드)
const CATEGORY_COLORS = {
    'Branding': '#FF6B6B', // Muted Red
    'UX/UI': '#4A90E2', // Soft Blue
    'Web': '#01886b', // Mint
    'Graphic': '#F5A623', // Orange
    'Editorial': '#7baa7f', // Gray
    // 추가 카테고리...
    'DEFAULT': '#000000' // 정의되지 않은 경우 기본 블랙
};

const Works = () => {
    const [selectedFilters, setSelectedFilters] = useState([]);

    const allCategories = [...new Set(worksData.map(work => work.category.split(', ')).flat())];

    const toggleFilter = (cat) => {
        if (cat === 'ALL') {
            setSelectedFilters([]);
            return;
        }
        setSelectedFilters(
            prev => prev.includes(cat)
                ? prev.filter(item => item !== cat)
                : [
                    ...prev,
                    cat
                ]
        );
    };

    const filteredWorks = selectedFilters.length === 0
        ? worksData
        : worksData.filter(
            work => work.category.split(', ').some(cat => selectedFilters.includes(cat))
        );

    return (
        <main className="layout-container">
            <nav className="filter-nav">
                <button onClick={() => toggleFilter('ALL')}
                    // 1. 클래스 이름 뒤에 조건을 붙여줍니다.
                    className={`filter-btn ${selectedFilters.length === 0
                        ? 'active'
                        : ''}`}
                    // 2. 색상 스타일은 그대로 유지합니다.
                    style={{
                        color: selectedFilters.length === 0
                            ? '#000'
                            : '#D1D1D1'
                    }}>
                    ALL
                </button>

                {
                    allCategories.map((cat) => {
                        const isActive = selectedFilters.includes(cat);
                        // 카테고리 이름에 맞는 색상 가져오기
                        const activeColor = CATEGORY_COLORS[cat] || CATEGORY_COLORS['DEFAULT'];

                        return (
                            <button key={cat} onClick={() => toggleFilter(cat)}
                                // 3. 여기도 동일하게 active 클래스 로직을 추가합니다.
                                className={`filter-btn ${isActive
                                    ? 'active'
                                    : ''}`} style={{
                                    color: isActive
                                        ? activeColor
                                        : '#818181'
                                }}>
                                {cat.toUpperCase()}
                            </button>
                        );
                    })
                }
            </nav>

            <div className="works-wrapper">
                {
                    filteredWorks.map((work) => (
                        <WorkCard key={work.id} work={work} selectedFilters={selectedFilters} categoryColors={CATEGORY_COLORS}
                            // 색상표 전달
/>
                    ))
                }
            </div>
        </main>
    );
};

export default Works;
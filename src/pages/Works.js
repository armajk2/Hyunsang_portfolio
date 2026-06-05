import React, { useState } from 'react';
import { worksData } from '../data/worksData';
import WorkCard from '../components/WorkCard';

// 1. 새롭게 확정한 4대 도메인 텍스트와 서브 카테고리를 아우르는 컬러 시스템 리셋
const CATEGORY_COLORS = {
    // 4대 축 깔끔한 도메인 컬러 시스템
    'IDENTITY': '#FF6B6B',   // Muted Red
    'GRAPHIC': '#F5A623',    // Orange
    'DIGITAL': '#4A90E2',    // Soft Blue
    'MOTION': '#01886b',     // Mint
    
    // 서브 카테고리 컬러 매칭 (WorkCard 렌더링용)
    'Branding': '#FF6B6B',
    'Package': '#F5A623',
    'Graphic': '#F5A623',
    'Editorial': '#7baa7f',
    'UX/UI': '#4A90E2',
    'Web': '#4A90E2',
    'Video': '#01886b',
    'Animation': '#01886b',
    'Media Art': '#01886b',
    'Motion Graphics': '#01886b',
    '3D Interaction': '#01886b',
    'Merchandising': '#FF6B6B',

    'DEFAULT': '#000000'
};

const Works = () => {
    // 기존 단일 토글 상태 구조 유지
    const [selectedFilters, setSelectedFilters] = useState([]);

    // 2. 화면 상단에 정렬할 카테고리 순서를 명확하게 배열로 고정합니다. (가장 정갈한 UI 배치)
    const navigationCategories = ['IDENTITY', 'GRAPHIC', 'DIGITAL', 'MOTION'];

    const toggleFilter = (cat) => {
        // 💡 [UX 스크롤 매직] 카테고리 버튼을 누르는 순간 화면 최상단(y: 0)으로 스크롤을 튕겨줍니다.
        // 포인터가 툭 끊기는 느낌이 싫다면 behavior: 'smooth'를 줄 수 있지만, 
        // 필터링 결과물 반응 속도 체감을 높이려면 아래처럼 즉시 반응(인스턴트)형태가 포트폴리오 스튜디오 톤에 제일 잘 붙습니다.
        window.scrollTo({ top: 0, behavior: 'auto' });

        if (cat === 'ALL') {
            setSelectedFilters([]);
            return;
        }
        // 단일 선택 라디오 토글 핸들러
        setSelectedFilters(prev => prev.includes(cat) ? [] : [cat]);
    };

    // 데이터 필터링 로직
    const filteredWorks = selectedFilters.length === 0
        ? worksData
        : worksData.filter(work => selectedFilters.includes(work.category));

    return (
        <main className="layout-container">
            <nav className="filter-nav">
                <button 
                    onClick={() => toggleFilter('ALL')}
                    className={`filter-btn ${selectedFilters.length === 0 ? 'active' : ''}`}
                    style={{
                        color: selectedFilters.length === 0 ? '#000' : '#D1D1D1',
                        fontWeight: selectedFilters.length === 0 ? '700' : '400'
                    }}
                >
                    ALL
                </button>

                {
                    // 3. 고정된 네비게이션 순서대로 상단 필터 바를 단정하게 뿌려줍니다.
                    navigationCategories.map((cat) => {
                        const isActive = selectedFilters.includes(cat);
                        const activeColor = CATEGORY_COLORS[cat] || CATEGORY_COLORS['DEFAULT'];

                        return (
                            <button 
                                key={cat} 
                                onClick={() => toggleFilter(cat)}
                                className={`filter-btn ${isActive ? 'active' : ''}`} 
                                style={{
                                    color: isActive ? activeColor : '#818181',
                                    fontWeight: isActive ? '700' : '400'
                                }}
                            >
                                {cat}
                            </button>
                        );
                    })
                }
            </nav>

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
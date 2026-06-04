import React from 'react';
import { Link } from 'react-router-dom';

const WorkCard = ({ work, selectedFilters, categoryColors }) => {
  const thumbPath = `/assets/works/${work.folder}/thumbnail.webp`;

  // 단정한 년도 표기를 위한 파싱 함수
  const formatYear = (period) => {
    if (!period) return '';
    const years = period.split(' - ').map(p => p.split('.')[0]); 
    return years[0] === years[1] ? years[0] : `${years[0]} — ${years[1]}`;
  };

  // 현재 상단 탭에서 선택된 대분류 문자열 추출 ('VISUAL & GRAPHIC' 등)
  const currentActiveCategory = selectedFilters[0]; 

  return (
    <Link to={`/work/${work.id}`} className="work-card">
      <div className="thumbnail-box">
        <img src={thumbPath} alt={work.title} loading="lazy" />
        <div className="hover-overlay">
          <h2 className="h2">{work.title}</h2>
          {work.desc && <p className="body">{work.desc}</p>}
        </div>
      </div>

      <div className="work-info">
        {/* [순서 1] 타이틀 */}
        <h3 className="h2" style={{ marginBottom: '4px', fontWeight: '700' }}>
          {work.title}
        </h3>
        
        {/* [순서 2] UX 개선된 세부 카테고리 영역 */}
        <div className="tag-container" style={{ marginBottom: '8px' }}>
          {work.subcategory && work.subcategory.map((sub, index) => {
            
            // 💡 UX 핵심 로직 리셋
            let tagColor = '#818181'; // 1. 기본값 (ALL 상태일 때): 시선을 빼앗지 않는 차분한 미디움 그레이
            
            if (currentActiveCategory) {
              // 2. 특정 대분류 탭이 켜졌을 때
              if (work.category === currentActiveCategory) {
                // 이 카드가 현재 선택된 대분류에 속한다면, 해당 대분류의 시스템 컬러로 포인트를 줍니다.
                tagColor = categoryColors[currentActiveCategory] || categoryColors['DEFAULT'];
              } else {
                // 선택되지 않은 다른 대분류의 카드라면 태그를 연하게 흐립니다.
                tagColor = '#D1D1D1';
              }
            }

            return (
              <span 
                key={index} 
                className="tag" 
                style={{ 
                  color: tagColor }}
              >
                {sub}
                {index < work.subcategory.length - 1 && <span className="separator" style={{ color: '#D1D1D1' }}>, </span>}
              </span>
            );
          })}
        </div>

        {/* [순서 3] 맨 아래 대분류 & 년도 캡션 */}
        <p className="caption">
          {work.category ? work.category.toUpperCase() : ''} &middot; {formatYear(work.period)}
        </p>
      </div>
    </Link>
  );
};

export default WorkCard;
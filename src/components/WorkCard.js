import React from 'react';
import { Link } from 'react-router-dom';
import { workThumbnail } from '../utils/paths';
import { TAG_COLORS, getCategoryColor, workHasCategory } from '../constants/categories';

const WorkCard = ({ work, selectedFilters }) => {
  const thumbPath = workThumbnail(work);

  const formatYear = (period) => {
    if (!period) return '';
    const years = period.split(' - ').map(p => p.split('.')[0]); 
    return years[0] === years[1] ? years[0] : `${years[0]} — ${years[1]}`;
  };

  // 필터가 없으면 기본 회색, 선택된 카테고리에 속하면 그 색, 아니면 흐린 회색
  const currentActiveCategory = selectedFilters[0];
  const tagColor = !currentActiveCategory
    ? TAG_COLORS.DEFAULT
    : workHasCategory(work, currentActiveCategory)
      ? getCategoryColor(currentActiveCategory)
      : TAG_COLORS.INACTIVE;

  return (
    <Link to={`/work/${work.id}`} className="work-card">
      {/* 💡 상단 썸네일 영역: 오버레이 태그 완전히 삭제 */}
      <div className="thumbnail-box">
        <img src={thumbPath} alt={work.title} loading="lazy" />
      </div>

      <div className="work-info">
        <h3 className="h2">
          {work.title}
        </h3>
        
        <div className="tag-container">
          {work.subcategory && work.subcategory.map((sub, index) => (
            <span key={index} className="tag" style={{ color: tagColor }}>
              {sub}
              {/* 구분자 색상은 global.css의 .separator */}
              {index < work.subcategory.length - 1 && <span className="separator">, </span>}
            </span>
          ))}
        </div>

        <p className="caption">
          {work.category ? work.category.toUpperCase() : ''} &middot; {formatYear(work.period)}
        </p>
      </div>
    </Link>
  );
};

export default WorkCard;
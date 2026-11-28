import React from 'react';
import { Link } from 'react-router-dom';
import { workThumbnail } from '../utils/paths';
import { getCategoryColor, workHasCategory } from '../constants/categories';

const WorkCard = ({ work, selectedFilters }) => {
  const thumbPath = workThumbnail(work);

  const formatYear = (period) => {
    if (!period) return '';
    const years = period.split(' - ').map(p => p.split('.')[0]); 
    return years[0] === years[1] ? years[0] : `${years[0]} — ${years[1]}`;
  };

  const currentActiveCategory = selectedFilters[0]; 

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
          {work.subcategory && work.subcategory.map((sub, index) => {
            let tagColor = '#818181'; 
            
            if (currentActiveCategory) {
              if (workHasCategory(work, currentActiveCategory)) {
                tagColor = getCategoryColor(currentActiveCategory);
              } else {
                tagColor = '#D1D1D1';
              }
            }

            return (
              <span 
                key={index} 
                className="tag" 
                style={{ color: tagColor }}
              >
                {sub}
                {index < work.subcategory.length - 1 && <span className="separator" style={{ color: '#D1D1D1' }}>, </span>}
              </span>
            );
          })}
        </div>

        <p className="caption">
          {work.category ? work.category.toUpperCase() : ''} &middot; {formatYear(work.period)}
        </p>
      </div>
    </Link>
  );
};

export default WorkCard;
import React from 'react';
import { Link } from 'react-router-dom';

const WorkCard = ({ work, selectedFilters, categoryColors }) => {
  const thumbPath = `/assets/works/${work.folder}/thumbnail.webp`;
  const categories = work.category.split(', ');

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
        <h3 className="h2">{work.title}</h3>
        <p className="caption">{work.period}</p>
        
        <div className="tag-container">
          {categories.map((cat, index) => {
            const isMatched = selectedFilters.includes(cat);
            // 필터가 비어있거나(ALL) 현재 태그가 선택된 필터에 포함될 때 고유색 적용
            const tagColor = isMatched 
              ? (categoryColors[cat] || categoryColors['DEFAULT']) 
              : '#D1D1D1';

            return (
              <span 
                key={index} 
                className="tag" 
                style={{ 
                  color: tagColor, 
                  transition: 'color 0.4s ease',
                  fontWeight: isMatched ? '600' : '600' // 선택된 태그는 살짝 두껍게
                }}
              >
                {cat}
                {index < categories.length - 1 && <span className="separator">, </span>}
              </span>
            );
          })}
        </div>
      </div>
    </Link>
  );
};

export default WorkCard;
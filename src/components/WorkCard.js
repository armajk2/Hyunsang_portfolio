import React from 'react';
import { Link } from 'react-router-dom';

const WorkCard = ({ work }) => {
  return (
    <Link to={`/work/${work.id}`} className="work-card">
      <div className="thumbnail-box">
        {work.thumbnail && (
          <img 
            src={work.thumbnail} 
            alt={work.title} 
            loading="lazy"
          />
        )}
        
        {/* 마우스 호버 시 나타나는 정보 영역 */}
        <div className="hover-overlay">
  <h2 className="h2">{work.title}</h2>
  {/* work.desc가 있을 때만 <p> 태그를 그려라 */}
  {work.desc && (
    <p className="body">
      {work.desc}
    </p>
  )}
</div>
      </div>

      {/* 카드 하단 정보 영역: CSS의 .work-info 규칙을 따름 */}
      <div className="work-info">
        <h3 className="h2">{work.title}</h3>
        
        {/* 인라인 스타일을 지우고 클래스만 남겼습니다. 
           색상과 간격은 CSS의 .caption 규칙에서 자동으로 처리됩니다. 
        */}
        <p className="caption">
          {work.period}
        </p>
        <p className="tag">
          {work.category}
        </p>
      </div>
    </Link>
  );
};

export default WorkCard;
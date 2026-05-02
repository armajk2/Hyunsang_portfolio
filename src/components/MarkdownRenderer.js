import React, { useState, useRef } from 'react';
import ReactMarkdown from 'react-markdown';
import rehypeRaw from 'rehype-raw';
import '../styles/markdown.css';

// Before/After 비교 슬라이더 컴포넌트
const ComparisonSlider = ({ before, after }) => {
  const [sliderPos, setSliderPos] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef(null);

  const handleMove = (e) => {
    if (!isDragging || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.pageX || (e.touches && e.touches[0].pageX);
    const relativeX = x - rect.left;
    const newPos = (relativeX / rect.width) * 100;
    setSliderPos(Math.max(0, Math.min(100, newPos)));
  };

  return (
    <div 
      ref={containerRef}
      className={`comparison-slider ${isDragging ? 'is-dragging' : ''}`}
      onMouseDown={() => setIsDragging(true)}
      onMouseUp={() => setIsDragging(false)}
      onMouseLeave={() => setIsDragging(false)}
      onMouseMove={handleMove}
      onTouchStart={() => setIsDragging(true)}
      onTouchEnd={() => setIsDragging(false)}
      onTouchMove={(e) => handleMove(e)}
    >
      <img src={after} className="slider-image after" alt="after" />
      <div className="slider-overlay" style={{ width: `${sliderPos}%` }}>
        <img src={before} className="slider-image before" alt="before" />
      </div>
      <div className="slider-handle" style={{ left: `${sliderPos}%` }}>
        <span>↔</span>
      </div>
    </div>
  );
};

// 자동재생 비디오 컴포넌트
const VideoPlayer = ({ src }) => {
  const videoRef = useRef(null);
  const togglePlay = () => {
    if (videoRef.current.paused) videoRef.current.play();
    else videoRef.current.pause();
  };
  return (
    <div className="video-container">
      <video 
        ref={videoRef} 
        src={src} 
        autoPlay loop muted playsInline 
        onClick={togglePlay}
      />
    </div>
  );
};

const MarkdownRenderer = ({ content }) => {
  // 목차 연결을 위한 ID 생성 로직[cite: 1]
  const generateId = (text) => {
    if (!text) return '';
    return text.toLowerCase().trim().replace(/\s+/g, '-').replace(/[^\wㄱ-ㅎㅏ-ㅣ가-힣-]/g, '');
  };

  const getTextFromChildren = (children) => {
    return React.Children.toArray(children)
      .map((child) => {
        if (typeof child === 'string') return child;
        if (child?.props?.children) return getTextFromChildren(child.props.children);
        return '';
      })
      .join('').trim();
  };

  // 캐러셀 드래그 핸들러
  const handleMouseDown = (e) => {
    const container = e.currentTarget;
    container.dataset.isDown = "true";
    container.dataset.startX = e.pageX - container.offsetLeft;
    container.dataset.scrollLeft = container.scrollLeft;
  };
  const handleMouseLeave = (e) => { e.currentTarget.dataset.isDown = "false"; };
  const handleMouseUp = (e) => { e.currentTarget.dataset.isDown = "false"; };
  const handleMouseMove = (e) => {
    const container = e.currentTarget;
    if (container.dataset.isDown !== "true") return;
    e.preventDefault();
    const x = e.pageX - container.offsetLeft;
    const walk = (x - parseFloat(container.dataset.startX)) * 2;
    container.scrollLeft = parseFloat(container.dataset.scrollLeft) - walk;
  };

  return (
    <div className="markdown-content">
      <ReactMarkdown
        rehypePlugins={[rehypeRaw]}
        components={{
          // 목차 이동을 위한 헤더 id 부여[cite: 1]
          h2: ({node, children, ...props}) => {
            const titleText = getTextFromChildren(children);
            const headerId = generateId(titleText);
            return <h2 id={headerId} className="section-title" {...props}>{children}</h2>;
          },

          details: ({ children }) => <details className="info-toggle">{children}</details>,
          summary: ({ children }) => (
            <summary className="toggle-trigger">
              {children} <span className="toggle-icon">[OPEN]</span>
            </summary>
          ),
          
          // 이미지 캡션/출처 스타일[cite: 1]
          em: ({ node, children, ...props }) => (
            <span className="blog-figcaption" {...props}>{children}</span>
          ),

          p: ({ node, children, ...props }) => {
            const childrenArray = React.Children.toArray(children);
            const images = childrenArray.filter(child => 
              child.type === 'img' || (child.props && (child.props.src || child.props.node?.tagName === 'img'))
            );

            // 슬라이더 규칙 (이미지 2장 + 'vs')[cite: 1]
            if (images.length === 2 && childrenArray.some(c => typeof c === 'string' && c.trim().toLowerCase() === 'vs')) {
              const src1 = images[0].props.src || images[0].props.node?.properties?.src;
              const src2 = images[1].props.src || images[1].props.node?.properties?.src;
              return <ComparisonSlider before={src1} after={src2} />;
            }

            // 6장 그리드 규칙[cite: 1]
            if (images.length === 6) {
              return (
                <div className="grid-archive-6">
                  {images.map((img, idx) => <div key={idx} className="grid-item">{img}</div>)}
                </div>
              );
            }

            // 캐러셀 규칙 (이미지 3장 이상)[cite: 1]
            if (images.length >= 3) {
              return (
                <div className="carousel-container">
                  <div className="custom-scrollbar" 
                    onMouseDown={handleMouseDown} onMouseLeave={handleMouseLeave}
                    onMouseUp={handleMouseUp} onMouseMove={handleMouseMove}
                  >
                    {images.map((img, idx) => <div key={idx} className="carousel-item">{img}</div>)}
                  </div>
                </div>
              );
            }

            // 비디오 파일 감지 (.mp4)[cite: 1]
            const videoImage = images.find(img => {
              const src = img.props.src || img.props.node?.properties?.src;
              return src?.toLowerCase().endsWith('.mp4');
            });
            if (videoImage) {
              const videoSrc = videoImage.props.src || videoImage.props.node?.properties?.src;
              return <VideoPlayer src={videoSrc} />;
            }

            // 혼합 그리드 (이미지 1장 + 설명)[cite: 1]
            if (images.length === 1 && childrenArray.length > 1) {
              // 캡션(em)이 포함되어 있다면 그리드 레이아웃을 무시하고 일반 렌더링[cite: 1]
              const hasCaption = childrenArray.some(child => 
                child.type === 'em' || (child.props && (child.props.node?.tagName === 'em'))
              );

              if (!hasCaption) {
                const isImageFirst = childrenArray[0] === images[0];
                return (
                  <div className={`mixed-grid ${isImageFirst ? 'img-first' : 'txt-first'}`}>
                    {children}
                  </div>
                );
              }
            }

            // 2단 그리드 (이미지만 2장)[cite: 1]
            if (images.length === 2) {
              return (
                <div className="grid-2-column">
                  {images.map((img, idx) => <div key={idx}>{img}</div>)}
                </div>
              );
            }

            return <p className="body-text" {...props}>{children}</p>;
          },
          
img: ({node, ...props}) => <img className="content-image" alt={props.alt || ""} {...props} loading="lazy" />        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
};

export default MarkdownRenderer;
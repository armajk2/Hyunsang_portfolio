import React, { useRef } from 'react';
import ReactMarkdown from 'react-markdown';
import rehypeRaw from 'rehype-raw';
import '../styles/markdown.css';

// 1. 자동재생 비디오 컴포넌트
const VideoPlayer = ({ src }) => {
  const videoRef = useRef(null);
  return (
    <div className="video-container">
      <video ref={videoRef} src={src} autoPlay loop muted playsInline />
    </div>
  );
};

const MarkdownRenderer = ({ content, projectId }) => {
  // [System Logic] 넘버링 시스템 경로 변환
const transformSrc = (src) => {
    if (!src) return '';
    // 이미 전체 경로(http나 /assets로 시작)가 적혀있으면 그대로 반환
    if (src.startsWith('http') || src.startsWith('/assets')) return src;
    
    const hasExtension = /\.(jpg|jpeg|png|gif|webp|mp4)$/i.test(src);
    const fileName = hasExtension ? src : `${src}.webp`;
    
    // [현상님의 새로운 규칙 적용]
    // 마크다운은 /posts/works/에 있지만, 이미지는 /assets/works/에서 가져옴
    return `/assets/works/${projectId}/${fileName}`;
  };

  const generateId = (text) => text?.toLowerCase().trim().replace(/\s+/g, '-').replace(/[^\wㄱ-ㅎㅏ-ㅣ가-힣-]/g, '') || '';

  const getTextFromChildren = (children) => {
    return React.Children.toArray(children)
      .map(child => typeof child === 'string' ? child : (child?.props?.children ? getTextFromChildren(child.props.children) : ''))
      .join('').trim();
  };

  // Carousel Drag Logic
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
          h2: ({node, children, ...props}) => (
            <h2 id={generateId(getTextFromChildren(children))} className="section-title" {...props}>{children}</h2>
          ),
          
          details: ({ children }) => <details className="info-toggle">{children}</details>,
          summary: ({ children }) => (
            <summary className="toggle-trigger">{children} <span className="toggle-icon">[OPEN]</span></summary>
          ),

          em: ({ children, ...props }) => <span className="blog-figcaption" {...props}>{children}</span>,

          p: ({ node, children, ...props }) => {
            const childrenArray = React.Children.toArray(children);
            const images = childrenArray.filter(child => 
              child.type === 'img' || (child.props && (child.props.src || child.props.node?.tagName === 'img'))
            );

            // 1. 6장 그리드
            if (images.length === 6) {
              return (
                <div className="grid-archive-6">
                  {images.map((img, idx) => (
                    <div key={`grid6-${idx}`} className="grid-item">
                      <img src={transformSrc(img.props.src)} alt={img.props.alt} className="content-image" />
                    </div>
                  ))}
                </div>
              );
            }

            // 2. 캐러셀 (3장 이상)
            if (images.length >= 3) {
              return (
                <div className="carousel-container">
                  <div className="custom-scrollbar" 
                    onMouseDown={handleMouseDown} onMouseLeave={handleMouseLeave}
                    onMouseUp={handleMouseUp} onMouseMove={handleMouseMove}
                  >
                    {images.map((img, idx) => (
                      <div key={`carousel-${idx}`} className="carousel-item">
                        <img src={transformSrc(img.props.src)} alt={img.props.alt} className="content-image" />
                      </div>
                    ))}
                  </div>
                </div>
              );
            }

            // 3. 비디오 플레이어 (.mp4)
            const videoImage = images.find(img => transformSrc(img.props.src)?.toLowerCase().endsWith('.mp4'));
            if (videoImage) return <VideoPlayer src={transformSrc(videoImage.props.src)} />;

            // 4. 혼합 그리드 (이미지 1장 + 텍스트)
            if (images.length === 1 && childrenArray.length > 1) {
              const hasCaption = childrenArray.some(child => child.type === 'em' || child.props?.node?.tagName === 'em');
              if (!hasCaption) {
                return <div className={`mixed-grid ${childrenArray[0] === images[0] ? 'img-first' : 'txt-first'}`}>{children}</div>;
              }
            }

            // 5. 2단 그리드
            if (images.length === 2) {
              return (
                <div className="grid-2-column">
                  {images.map((img, idx) => (
                    <div key={`grid2-${idx}`}>
                      <img src={transformSrc(img.props.src)} alt={img.props.alt} className="content-image" />
                    </div>
                  ))}
                </div>
              );
            }

            return <p className="body-text" {...props}>{children}</p>;
          },
          
          img: ({node, ...props}) => (
            <img className="content-image" src={transformSrc(props.src)} alt={props.alt || ""} loading="lazy" />
          )
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
};

export default MarkdownRenderer;
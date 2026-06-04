import React, { useRef } from 'react';
import ReactMarkdown from 'react-markdown';
import rehypeRaw from 'rehype-raw';
import '../styles/markdown.css';

// 1. 기존 자동재생 로컬 비디오 컴포넌트
const VideoPlayer = ({ src }) => {
  const videoRef = useRef(null);
  return (
    <div className="video-container">
      <video ref={videoRef} src={src} autoPlay loop muted playsInline />
    </div>
  );
};

// 2. 고용량 아카이브 영상용 유튜브 플레이어
const YoutubePlayer = ({ url }) => {
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
  const match = url.match(regExp);
  const videoId = (match && match[2].length === 11) ? match[2] : null;

  if (!videoId) return null;

  return (
    <div className="youtube-video-container">
      <iframe
        src={`https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1&loop=1&playlist=${videoId}&modestbranding=1&rel=0`}
        title="Project Video Player"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
    </div>
  );
};

// 3. 프리뷰와 다운로드 액션을 일체화한 PDF 아카이브 컴포넌트 (글자 제거 버전)
const PdfDownloadCard = ({ src, alt, projectId }) => {
  // src에서 순수 파일명만 안전하게 뽑아내어 프리뷰 webp 경로 생성
  const pureFileName = src.split('/').pop(); 
  const previewFileName = pureFileName.replace(/\.pdf$/i, '-preview.webp');
  const previewSrc = `/assets/works/${projectId}/${previewFileName}`;

  return (
    <div className="pdf-archive-card" style={{ margin: '32px 0 56px 0', width: '100%' }}>
      {/* 1. 첫 장면 프리뷰 이미지 */}
      <div className="pdf-preview-box" style={{ borderRadius: '6px', overflow: 'hidden', border: '1px solid var(--clr-border, #EAEAEA)', marginBottom: '24px' }}>
        <img 
          src={previewSrc} 
          alt={`${alt || 'PDF'} Preview`} 
          style={{ width: '100%', display: 'block', objectFit: 'cover' }} 
        />
      </div>
      
      {/* 2. 다운로드 액션 버튼 (설명 글자 영역을 완전히 제거) */}
      <div className="pdf-action-box" style={{ textAlign: 'center' }}>
        <a 
          href={src} 
          download
          className="pdf-download-btn"
          style={{
            display: 'inline-block',
            padding: '14px 40px', // 버튼 볼륨감을 위해 살짝 넓힘
            backgroundColor: 'var(--green-100)',
            color: '#FFF',
            fontWeight: '600',
            fontSize: '14px',
            textDecoration: 'none',
            borderRadius: '4px',
            letterSpacing: '0.05em', // 영문 자간 최적화
            transition: 'all 0.2s ease'
          }}
          onMouseOver={(e) => e.currentTarget.style.opacity = 0.85}
          onMouseOut={(e) => e.currentTarget.style.opacity = 1}
        >
          DOWNLOAD PDF ARCHIVE
        </a>
      </div>
    </div>
  );
};

const MarkdownRenderer = ({ content, projectId }) => {
  // 넘버링 시스템 경로 변환
  const transformSrc = (src) => {
    if (!src) return '';
    if (src.startsWith('http') || src.startsWith('/assets')) return src;
    
    // PDF 확장자 예외 처리 추가
    const isPdf = /\.pdf$/i.test(src);
    if (isPdf) return `/assets/works/${projectId}/${src}`;

    const hasExtension = /\.(jpg|jpeg|png|gif|webp|mp4)$/i.test(src);
    const fileName = hasExtension ? src : `${src}.webp`;
    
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

            // [추가 시스템 로직] 유튜브 링크 감지 엔진
            const youtubeImage = images.find(img => img.props.src?.includes('youtube.com') || img.props.src?.includes('youtu.be'));
            if (youtubeImage) {
              return <YoutubePlayer url={youtubeImage.props.src} />;
            }

            // 💡 [추가 시스템 로직] 마크다운 이미지 태그 내부의 PDF 감지 엔진
            const pdfFile = images.find(img => img.props.src?.toLowerCase().endsWith('.pdf'));
            if (pdfFile) {
              return (
                <PdfDownloadCard 
                  src={transformSrc(pdfFile.props.src)} 
                  alt={pdfFile.props.alt} 
                  projectId={projectId} 
                />
              );
            }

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

            // 3. 기존 비디오 플레이어 (.mp4 로컬 자동재생용)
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
          
          img: ({node, ...props}) => {
            if (props.src?.includes('youtube.com') || props.src?.includes('youtu.be')) {
              return <YoutubePlayer url={props.src} />;
            }
            // 💡 개별 태그 렌더링에서도 PDF를 관찰하면 컴포넌트로 강제 전환
            if (props.src?.toLowerCase().endsWith('.pdf')) {
              return <PdfDownloadCard src={transformSrc(props.src)} alt={props.alt} projectId={projectId} />;
            }
            return <img className="content-image" src={transformSrc(props.src)} alt={props.alt || ""} loading="lazy" />;
          }
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
};

export default MarkdownRenderer;
import React, { useRef, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import rehypeRaw from 'rehype-raw';
import '../styles/markdown.css';

// ==========================================================================
// 1. 로컬 비디오 플레이어 컴포넌트
// ==========================================================================
const VideoPlayer = ({ src }) => {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(true);

  const handleVideoClick = () => {
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      videoRef.current.play();
      setIsPlaying(true);
    }
  };

  return (
    <div className="video-container">
      <video 
        ref={videoRef} 
        src={src} 
        autoPlay 
        loop 
        muted 
        playsInline 
        onClick={handleVideoClick}
        style={{ cursor: 'pointer' }}
      />
    </div>
  );
};

// ==========================================================================
// 2. 유튜브 플레이어 컴포넌트
// ==========================================================================
const YoutubePlayer = ({ url, isFirst }) => {
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
  const match = url.match(regExp);
  const videoId = (match && match[2].length === 11) ? match[2] : null;

  if (!videoId) return null;

  const autoPlayValue = isFirst ? '1' : '0';
  const embedUrl = `https://www.youtube.com/embed/${videoId}?autoplay=${autoPlayValue}&mute=1&loop=1&playlist=${videoId}&modestbranding=1&rel=0`;

  return (
    <div className="youtube-video-container">
      <iframe
        src={embedUrl}
        title="Project Video Player"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
    </div>
  );
};

// ==========================================================================
// 3. PDF 다운로드 카드 컴포넌트
// ==========================================================================
const PdfDownloadCard = ({ src, alt, projectId }) => {
  const pureFileName = src.split('/').pop(); 
  const previewFileName = pureFileName.replace(/\.pdf$/i, '-preview.webp');
  const previewSrc = `/assets/works/${projectId}/${previewFileName}`;

  return (
    <div className="pdf-archive-card" style={{ margin: '32px 0 56px 0', width: '100%' }}>
      <div className="pdf-preview-box" style={{ borderRadius: '6px', overflow: 'hidden', border: '1px solid var(--clr-border, #EAEAEA)', marginBottom: '24px' }}>
        <img src={previewSrc} alt={`${alt || 'PDF'} Preview`} style={{ width: '100%', display: 'block', objectFit: 'cover' }} />
      </div>
      <div className="pdf-action-box" style={{ textAlign: 'center' }}>
        <a 
          href={src} 
          download
          className="pdf-download-btn"
          style={{
            display: 'inline-block',
            padding: '14px 40px',
            backgroundColor: 'var(--green-100)',
            color: '#FFF',
            fontWeight: '600',
            fontSize: '14px',
            textDecoration: 'none',
            borderRadius: '4px',
            letterSpacing: '0.05em',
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

// ==========================================================================
// MAIN RENDERING ENGINE
// ==========================================================================
const MarkdownRenderer = ({ content, projectId }) => {
  let youtubeIndex = 0;

  const transformSrc = (src) => {
    if (!src) return '';
    if (src.startsWith('http') || src.startsWith('/assets')) return src;
    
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

  // Carousel Drag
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
          // H2: 대단위 영역 분리 타이틀
          h2: ({node, children, ...props}) => (
            <h2 id={generateId(getTextFromChildren(children))} className="section-title" {...props}>{children}</h2>
          ),
          
          // H3: 이미지 바로 직전에 매칭되는 [소제목 시스템] 정의
          h3: ({node, children, ...props}) => (
            <h3 className="project-media-subtitle" {...props}>{children}</h3>
          ),
          
          // DETAILS & SUMMARY: 프로젝트별 통째로 접고 펼치는 아코디언 매칭
          details: ({ children }) => <details className="project-archive-toggle">{children}</details>,
          summary: ({ children }) => (
            <summary className="project-toggle-trigger">
              <span className="toggle-text">{children}</span>
              <span className="toggle-status-icon">[VIEW PROJECT]</span>
            </summary>
          ),

          // EM: 캡션용 기본 인라인 태그
          em: ({ children, ...props }) => <span className="blog-figcaption" {...props}>{children}</span>,

          p: ({ node, children, ...props }) => {
            const childrenArray = React.Children.toArray(children);
            const images = childrenArray.filter(child => 
              child.type === 'img' || (child.props && (child.props.src || child.props.node?.tagName === 'img'))
            );

            // 유튜브 엔진
            const youtubeImage = images.find(img => img.props.src?.includes('youtube.com') || img.props.src?.includes('youtu.be'));
            if (youtubeImage) {
              youtubeIndex++;
              return <YoutubePlayer url={youtubeImage.props.src} isFirst={youtubeIndex === 1} />;
            }

            // PDF 엔진
            const pdfFile = images.find(img => img.props.src?.toLowerCase().endsWith('.pdf'));
            if (pdfFile) {
              return <PdfDownloadCard src={transformSrc(pdfFile.props.src)} alt={pdfFile.props.alt} projectId={projectId} />;
            }

            // 이미지 1장 + 하단에 이탤릭체(*설명*)가 같이 묶여 들어온 경우
            if (images.length === 1 && childrenArray.length >= 2) {
              const captionElement = childrenArray.find(child => child.type === 'em' || child.props?.node?.tagName === 'em');
              const isMp4 = transformSrc(images[0].props.src)?.toLowerCase().endsWith('.mp4');

              return (
                <figure className="project-media-figure">
                  {isMp4 ? (
                    <VideoPlayer src={transformSrc(images[0].props.src)} />
                  ) : (
                    <img src={transformSrc(images[0].props.src)} alt={images[0].props.alt || ""} className="content-image" loading="lazy" />
                  )}
                  {captionElement && (
                    <figcaption className="project-media-caption">
                      {captionElement.props.children}
                    </figcaption>
                  )}
                </figure>
              );
            }

            // 6장 그리드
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

            // 캐러셀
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

            // 단순 단일 비디오 단독 렌더
            const videoImage = images.find(img => transformSrc(img.props.src)?.toLowerCase().endsWith('.mp4'));
            if (videoImage) return <VideoPlayer src={transformSrc(videoImage.props.src)} />;

            // 💡 5. 2단 그리드 (각 이미지별 개별 독립 캡션 매칭 엔진 고도화)
            if (images.length === 2) {
              const captionElements = childrenArray.filter(child => child.type === 'em' || child.props?.node?.tagName === 'em');

              return (
                <div className="grid-2-column">
                  {images.map((img, idx) => {
                    const isMp4 = transformSrc(img.props.src)?.toLowerCase().endsWith('.mp4');
                    const currentCaption = captionElements[idx];

                    return (
                      <figure key={`grid2-${idx}`} className="project-media-figure" style={{ margin: 0 }}>
                        {isMp4 ? (
                          <VideoPlayer src={transformSrc(img.props.src)} />
                        ) : (
                          <img src={transformSrc(img.props.src)} alt={img.props.alt || ""} className="content-image" loading="lazy" />
                        )}
                        {currentCaption && (
                          <figcaption className="project-media-caption">
                            {currentCaption.props.children}
                          </figcaption>
                        )}
                      </figure>
                    );
                  })}
                </div>
              );
            }

            return <p className="body-text" {...props}>{children}</p>;
          },
          
          img: ({node, ...props}) => {
            if (props.src?.includes('youtube.com') || props.src?.includes('youtu.be')) {
              youtubeIndex++;
              return <YoutubePlayer url={props.src} isFirst={youtubeIndex === 1} />;
            }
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
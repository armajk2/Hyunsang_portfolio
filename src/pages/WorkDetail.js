import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { worksData } from '../data/worksData';
import { useLanguage } from '../context/LanguageContext';
import MarkdownRenderer from '../components/MarkdownRenderer';
import { useMarkdown } from '../hooks/useMarkdown';
import { pickLocalized } from '../utils/localize';
import { workAssetBase, workPostPath } from '../utils/paths';

const WorkDetail = () => {
  const { id } = useParams();
  const { lang } = useLanguage();
  const [isProcessOpen, setIsProcessOpen] = useState(false);

  const work = worksData.find(w => w.id === id);

  // 1. 완성본 md
  const content = useMarkdown(
    work ? workPostPath(work, pickLocalized(work.fileName, lang)) : null,
    'Content not available in this language.'
  );

  // 2. 기획/프로세스 md (processFileName이 없으면 process_<lang>.md, 파일이 없으면 섹션 숨김)
  const processFile = work?.processFileName
    ? pickLocalized(work.processFileName, lang)
    : `process_${lang}.md`;
  const processContent = useMarkdown(work && processFile ? workPostPath(work, processFile) : null);

  useEffect(() => {
    window.scrollTo(0, 0);
    setIsProcessOpen(false); // 프로젝트·언어 변경 시 토글 초기화
  }, [work, lang]);

  if (!work) return <div className="layout-container">Project not found.</div>;

  return (
    <main className="work-detail-page">
      <article className="layout-container">
        {/* 헤더 영역 */}
        <header className="detail-header">
          <h1 className="h1">
            {typeof work.title === 'object' ? work.title[lang] : work.title}
          </h1>

          <div className="meta-info">
            <div className="meta-item">
              <p className="caption label">Period</p>
              <p className="caption value">{work.period}</p>
            </div>

            <div className="meta-item">
              <p className="caption label">Category</p>
              <p className="caption value">{work.category}</p>
            </div>

            {work.tools && work.tools.length > 0 && (
              <div className="meta-item">
                <p className="caption label">Tools</p>
                <p className="caption value">{work.tools.join(', ')}</p>
              </div>
            )}
          </div>
        </header>

        {/* 1. 완성본 영역 */}
        <div className="detail-body">
          <MarkdownRenderer content={content} basePath={workAssetBase(work)} />
        </div>

        {/* 2. 기획/프로세스 하단 토글 영역 (기획 문서가 존재할 때만 렌더링) */}
        {processContent && (
          <section className="work-process-section">
            <button
              type="button"
              className={`process-toggle-btn ${isProcessOpen ? 'is-open' : ''}`}
              onClick={() => setIsProcessOpen(prev => !prev)}
            >
              <div className="toggle-left">
                <span className="process-title">Process & Planning</span>
              </div>
              <span className="toggle-action">
                {isProcessOpen ? '닫기' : '열기'}
              </span>
            </button>


{isProcessOpen && (
  <div className="process-content-container">
    <MarkdownRenderer content={processContent} basePath={workAssetBase(work)} />
  </div>
)}
          </section>
        )}
      </article>
    </main>
  );
};

export default WorkDetail;
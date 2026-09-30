import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { worksData } from '../data/worksData';
import { useLanguage } from '../context/LanguageContext';
import MarkdownRenderer from '../components/MarkdownRenderer';
import '../styles/markdown.css';

const WorkDetail = () => {
  const { id } = useParams();
  const { lang } = useLanguage();
  const [content, setContent] = useState('');
  const [processContent, setProcessContent] = useState('');
  const [isProcessOpen, setIsProcessOpen] = useState(false);

  const work = worksData.find(w => w.id === id);

  useEffect(() => {
    window.scrollTo(0, 0);
    setIsProcessOpen(false); // 프로젝트 변경 시 토글 초기화
    setContent('');
    setProcessContent('');

    if (work) {
      const safeFolder = work.folder.replace(/\s+/g, '').toLowerCase();
      const file = typeof work.fileName === 'object' ? work.fileName[lang] : work.fileName;

      // 1. 기본 완성본 마크다운 fetch
      fetch(`/posts/works/${safeFolder}/${file}`)
        .then(res => {
          if (!res.ok) throw new Error('File not found');
          return res.text();
        })
        .then(text => setContent(text))
        .catch(() => setContent('Content not available in this language.'));

      // 2. 기획/프로세스 마크다운 fetch (데이터에 processFileName이 있거나, 없으면 process.md 호출)
      const processFile = work.processFileName
        ? (typeof work.processFileName === 'object' ? work.processFileName[lang] : work.processFileName)
        : `process_${lang}.md`;

      fetch(`/posts/works/${safeFolder}/${processFile}`)
        .then(res => (res.ok ? res.text() : ''))
        .then(text => setProcessContent(text))
        .catch(() => setProcessContent(''));
    }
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
          <MarkdownRenderer content={content} projectId={work.id} />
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
    {/* 💡 `${work.id}-process` 대신 `work.id`를 그대로 전달합니다 */}
    <MarkdownRenderer content={processContent} projectId={work.id} />
  </div>
)}
          </section>
        )}
      </article>
    </main>
  );
};

export default WorkDetail;
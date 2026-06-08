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
  const work = worksData.find(w => w.id === id);

useEffect(() => {
    window.scrollTo(0, 0);
    if (work) {
      // 💡 원본 데이터 구조를 유지하면서, 경로 전용 소문자/공백제거 변수 생성
      const safeFolder = work.folder.replace(/\s+/g, '').toLowerCase();
      const file = typeof work.fileName === 'object' ? work.fileName[lang] : work.fileName;
      
      // 💡 fetch 경로에 work.folder 대신 safeFolder를 주입합니다.
      fetch(`/posts/works/${safeFolder}/${file}`)
        .then(res => {
          if (!res.ok) throw new Error('File not found');
          return res.text();
        })
        .then(text => setContent(text))
        .catch(err => setContent('Content not available in this language.'));
    }
  }, [work, lang]);

  
  if (!work) return <div className="layout-container">Project not found.</div>;

  return (
    <main className="work-detail-page">
      <article className="layout-container">
        
        {/* 헤더 영역: 웹(3-10컬럼) / 모바일(1-4컬럼) */}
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

            {/* 💡 [신규 시스템 추가] 프로젝트에 녹아든 디자인 & 테크 스택 명시 */}
            {work.tools && work.tools.length > 0 && (
              <div className="meta-item">
                <p className="caption label">Tools</p>
                <p className="caption value">
                  {work.tools.join(', ')}
                </p>
              </div>
            )}
          </div>
        </header>

        {/* 본문 영역: MarkdownRenderer가 이 안에서 100%로 작동함 */}
        <div className="detail-body">
          <MarkdownRenderer content={content} projectId={work.id} />
        </div>

      </article>
    </main>
  );
};

export default WorkDetail;
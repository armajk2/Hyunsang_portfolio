import React, { useEffect, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { marked } from 'marked'; 
import '../styles/about.css';

const About = () => {
  const { lang } = useLanguage();
  const [content, setContent] = useState({ 
    statement: '', 
    education: '', 
    experience: '', 
    activities: '', 
    capabilities: '' 
  });

  useEffect(() => {
    const fetchContent = async () => {
      try {
        const res = await fetch(`/posts/about/${lang}.md`);
        const text = await res.text();
        
        // --- 세퍼레이터 기준으로 5개 도메인 영역 파싱
        const sections = text.split('---'); 
        setContent({
          statement: marked(sections[0] || ''),
          education: marked(sections[1] || ''),
          experience: marked(sections[2] || ''),
          activities: marked(sections[3] || ''),
          capabilities: marked(sections[4] || '')
        });
      } catch (err) {
        console.error("Content loading failed");
      }
    };
    fetchContent();
  }, [lang]);

  // 다국어 라벨 매칭 맵 시스템
  const labels = {
    statement: { ko: 'Statement', ja: 'Statement', en: 'Statement' },
    education: { ko: 'Education', ja: 'Education', en: 'Education' },
    experience: { ko: 'Experience', ja: 'Experience', en: 'Experience' },
    activities: { ko: 'Activities', ja: 'Activities', en: 'Activities' },
    capabilities: { ko: 'Capabilities', ja: 'Capabilities', en: 'Capabilities' },
    contact: { ko: 'Contact', ja: 'Contact', en: 'Contact' }
  };

  const categories = [
    { id: 'statement', label: labels.statement[lang], data: content.statement },
    { id: 'education', label: labels.education[lang], data: content.education },
    { id: 'experience', label: labels.experience[lang], data: content.experience },
    { id: 'activities', label: labels.activities[lang], data: content.activities },
    { id: 'capabilities', label: labels.capabilities[lang], data: content.capabilities },
  ];

  return (
    <main className="about-page">
      <div className="about-grid-container">
        

        {/* 1~5단: 마크다운 연동 루프 세일링 */}
        {categories.map((cat) => (
          <section key={cat.id} className={`about-row about-${cat.id}`}>
            <div className="about-category-col">
              <h2 className="about-caption">{cat.label}</h2>
            </div>
            
            <div className="about-content-col">
              <div 
                className="about-md-render" 
                dangerouslySetInnerHTML={{ __html: cat.data }} 
              />
            </div>
          </section>
        ))}

        {/* 6단: CONTACT 정적 섹션 영역 */}
        <section className="about-row about-contact">
          <div className="about-category-col">
            <h2 className="about-caption">{labels.contact[lang]}</h2>
          </div>
          
          <div className="about-content-col">
            <div className="about-contact-content">
              <a href="mailto:hyunsang.design@gmail.com" className="about-email-link">
                hyunsang.design@gmail.com
              </a>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
};

export default About;
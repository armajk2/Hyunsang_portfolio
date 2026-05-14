import React, { useEffect, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { marked } from 'marked'; 
import '../styles/about.css';

const About = () => {
  const { lang } = useLanguage();
  const [content, setContent] = useState({ philosophy: '', education: '', experience: '' });

  useEffect(() => {
    // 삭제됨: window.scrollTo(0, 0); -> 이제 자동으로 상단으로 이동하지 않습니다.

    const fetchContent = async () => {
      try {
        const res = await fetch(`/posts/about/${lang}.md`);
        const text = await res.text();
        
        const sections = text.split('---'); 
        setContent({
          philosophy: marked(sections[0] || ''),
          education: marked(sections[1] || ''),
          experience: marked(sections[2] || '')
        });
      } catch (err) {
        console.error("Content loading failed");
      }
    };
    fetchContent();
  }, [lang]);

  const categories = [
    { id: 'philosophy', label: lang === 'ko' ? '정현상에 대한 설명' : lang === 'ja' ? 'ヒョンサンについて' : 'About Hyunsang', data: content.philosophy },
    { id: 'education', label: lang === 'ko' ? '학력' : lang === 'ja' ? '学歴' : 'Education', data: content.education },
    { id: 'experience', label: lang === 'ko' ? '대외활동' : lang === 'ja' ? '課外活動' : 'Experience', data: content.experience },
  ];

  return (
    <main className="about-page">
      <div className="about-grid-container">
        
        <header className="about-intro-full">
          <h1 className="about-hero-text">
            Designing <span className="weight-700">Systems</span>,<br/>
            Not Just Interfaces.
          </h1>
        </header>

        {categories.map((cat) => (
          <section key={cat.id} className="about-row">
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

        <section className="about-row about-contact">
          <div className="about-category-col">
            <h2 className="about-caption">Get in touch</h2>
          </div>
          
          <div className="about-content-col">
            <div className="about-contact-content">
              <p className="about-contact-desc">
                {lang === 'ko' ? '함께 하는 그 날을 기대하며, 언제든지 연락 주세요.' : 
                 lang === 'ja' ? '一緒に働ける日を楽しみにしています。いつでもご連絡ください。' : 
                 'Looking forward to the day we can work together. Feel free to reach out anytime.'}
              </p>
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
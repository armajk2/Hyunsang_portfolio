import React, { useEffect, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { marked } from 'marked'; // 마크다운을 HTML로 변환하는 가벼운 라이브러리
import '../styles/about.css';

const About = () => {
  const { lang } = useLanguage();
  const [content, setContent] = useState({ philosophy: '', education: '', experience: '' });

  useEffect(() => {
    window.scrollTo(0, 0);
    // 각각의 섹션을 별도의 MD 파일로 관리하면 관리가 더 쉽습니다.
    // 혹은 하나의 파일에서 분리해서 가져올 수도 있지만, 가장 확실한 방법으로 제안합니다.
    const fetchContent = async () => {
      try {
        const res = await fetch(`/posts/about/${lang}.md`);
        const text = await res.text();
        
        // 간단한 예시로, MD 파일 내부의 특정 구분자(예: ---)로 내용을 나눈다고 가정합니다.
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
        
        {/* 인트로 상단 (전체 12컬럼 사용) */}
        <header className="about-intro-full">
          <h1 className="about-hero-text">
            Designing <span className="weight-700">Systems</span>,<br/>
            Not Just Interfaces.
          </h1>
        </header>

        {/* 2단 그리드 섹션 반복 */}
        {categories.map((cat) => (
          <section key={cat.id} className="about-row">
            {/* 좌측: 1~3 그리드 (우측 정렬) */}
            <div className="about-category-col">
              <h2 className="about-caption">{cat.label}</h2>
            </div>
            
            {/* 우측: 4~12 그리드 (내용) */}
            <div className="about-content-col">
              <div 
                className="about-md-render" 
                dangerouslySetInnerHTML={{ __html: cat.data }} 
              />
            </div>
          </section>
        ))}


        {/* Get in touch 섹션: 2단 그리드 유지 */}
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
      {/* mailto:를 사용하여 클릭 시 메일 작성창 열기 */}
      <a href="mailto:your-email@example.com" className="about-email-link">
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
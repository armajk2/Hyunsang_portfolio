import React from 'react';
import ReactMarkdown from 'react-markdown';
import rehypeRaw from 'rehype-raw';
import { useLanguage } from '../context/LanguageContext';
import { useMarkdown } from '../hooks/useMarkdown';
import '../styles/about.css';

// about/{lang}.md는 `---`만 있는 줄을 기준으로 아래 순서의 5개 섹션으로 나뉩니다.
const SECTIONS = [
  { id: 'statement', label: 'Statement' },
  { id: 'education', label: 'Education' },
  { id: 'experience', label: 'Experience' },
  { id: 'activities', label: 'Activities' },
  { id: 'capabilities', label: 'Capabilities' },
];

const About = () => {
  const { lang } = useLanguage();
  const markdown = useMarkdown(`/posts/about/${lang}.md`);
  const parts = markdown.split(/^---\s*$/m);

  return (
    <main className="about-page">
      <div className="about-grid-container">
        {/* 1~5단: 마크다운 섹션 */}
        {SECTIONS.map((section, index) => (
          <section key={section.id} className={`about-row about-${section.id}`}>
            <div className="about-category-col">
              <h2 className="about-caption">{section.label}</h2>
            </div>

            <div className="about-content-col">
              <div className="about-md-render">
                <ReactMarkdown rehypePlugins={[rehypeRaw]}>{parts[index] || ''}</ReactMarkdown>
              </div>
            </div>
          </section>
        ))}

        {/* 6단: CONTACT 정적 섹션 */}
        <section className="about-row about-contact">
          <div className="about-category-col">
            <h2 className="about-caption">Contact</h2>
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

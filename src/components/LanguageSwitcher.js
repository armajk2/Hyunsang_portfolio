import React from 'react';
import { useLanguage } from '../context/LanguageContext';

const LanguageSwitcher = () => {
  const { lang, setLang } = useLanguage();

  return (
    <div style={{ 
      display: 'grid', 
      // KO, EN, JA 각각 동일하게 35px씩 너비를 할당 (수치는 조절 가능)
      gridTemplateColumns: 'repeat(3, 35px)', 
      alignItems: 'center',
      height: '100%'
    }}>
      {['ko', 'en', 'ja'].map((l) => (
        <span 
          key={l} 
          onClick={() => setLang(l)} 
          style={{ 
            cursor: 'pointer', 
            fontSize: '12px', 
            textTransform: 'uppercase', 
            // 활성화된 언어는 더 진하게, 아니면 흐리게
            color: lang === l ? 'var(--clr-text-brand)' : 'var(--clr-text-caption)', 
            fontWeight: lang === l ? '800' : '200', 
            lineHeight: 1,
            textAlign: 'center', // 칸 안에서 텍스트 중앙 정렬
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            height: '100%',
            transition: 'color 0.2s ease' // 부드러운 색상 전환
          }}
        >
          {l}
        </span>
      ))}
    </div>
  );
};

export default LanguageSwitcher;
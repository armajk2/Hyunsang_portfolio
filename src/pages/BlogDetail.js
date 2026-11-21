import React, { useEffect, useState, useRef } from 'react';
import { useParams } from 'react-router-dom';
import { blogData } from '../data/blogData';
import { useLanguage } from '../context/LanguageContext';
import MarkdownRenderer from '../components/MarkdownRenderer';
import { blogPostBase, blogPostPath } from '../utils/paths';
import '../styles/markdown.css';

const BlogDetail = () => {
    const { id } = useParams();
    const { lang } = useLanguage();
    const [content, setContent] = useState('');
    const [toc, setToc] = useState([]);
    const [activeId, setActiveId] = useState('');
    
    // IntersectionObserver의 다중 감지를 방지하기 위한 가드 플래그
    const isScrollingRef = useRef(false);
    const scrollTimeoutRef = useRef(null);

    const post = blogData.find(b => String(b.id) === id);

    const generateId = (text) => {
        if (!text) return '';
        return text
            .toLowerCase()
            .trim()
            .replace(/\s+/g, '-')
            .replace(/[^\wㄱ-ㅎㅏ-ㅣ가-힣-]/g, '');
    };

    // 💡 UX 개선: 부드럽고 정확한 스크롤 이동 로직
    const scrollToId = (targetId) => {
        const element = document.getElementById(targetId);
        if (!element) return;

        isScrollingRef.current = true;
        setActiveId(targetId); // 클릭 시 즉각적인 시각적 피드백 제공

        const headerOffset = 140; // GNB와 타이틀 간격을 고려한 안전 마진
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
        });

        // 스크롤 애니메이션이 끝난 후 스크롤 스파이 재가동
        if (scrollTimeoutRef.current) clearTimeout(scrollTimeoutRef.current);
        scrollTimeoutRef.current = setTimeout(() => {
            isScrollingRef.current = false;
        }, 800);

        window.history.pushState(null, null, `#${targetId}`);
    };

    const handleScroll = (e, targetId) => {
        e.preventDefault();
        scrollToId(targetId);
    };

    // 데이터 페칭 및 TOC 추출
    useEffect(() => {
        window.scrollTo(0, 0);
        if (post) {
            const file = typeof post.fileName === 'object' ? post.fileName[lang] : post.fileName;

            fetch(blogPostPath(post, file))
                .then(res => res.ok ? res.text() : Promise.reject())
                .then(text => {
                    setContent(text);
                    
                    // 정규식을 튜닝하여 ## (H2) 뿐만 아니라 ### (H3)까지 계층적으로 아카이빙
                    const headingRegex = /^(##|###)\s+(.*)$/gm;
                    const matches = [];
                    let match;
                    
                    while ((match = headingRegex.exec(text)) !== null) {
                        const type = match[1]; // '##' 또는 '###'
                        const title = match[2].trim();
                        matches.push({
                            title,
                            id: generateId(title),
                            depth: type === '##' ? 2 : 3 // 💡 목차 위계 분리를 위한 Depth 정보 바인딩
                        });
                    }
                    setToc(matches);
                })
                .catch(() => setContent('Content not available.'));
        }
    }, [post, lang]);

    // 💡 UX 최적화: scroll 이벤트 대신 Intersection Observer를 사용하여 스크롤 성능 극대화 및 정확도 보정
    useEffect(() => {
        if (toc.length === 0) return;

        const observerOptions = {
            root: null,
            rootMargin: '-140px 0px -70% 0px', // 화면 상단 140px 이하 영역에 들어왔을 때 활성화
            threshold: 0
        };

        const observerCallback = (entries) => {
            // 사용자가 목차를 직접 클릭해 이동 중일 때는 스파이 연산을 일시 정지하여 깜빡임 방지
            if (isScrollingRef.current) return;

            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    setActiveId(entry.target.id);
                }
            });
        };

        const observer = new IntersectionObserver(observerCallback, observerOptions);

        // 마크다운 내부의 실제 헤더 요소들을 추적하여 관찰 시작
        toc.forEach((item) => {
            const element = document.getElementById(item.id);
            if (element) observer.observe(element);
        });

        return () => {
            observer.disconnect();
            if (scrollTimeoutRef.current) clearTimeout(scrollTimeoutRef.current);
        };
    }, [content, toc]);

    if (!post) return <div className="layout-container">Post not found.</div>;

    return (
        <main className="blog-detail-page">
            <article className="layout-container">

                <header className="detail-header">
                    <h1 className="h1 blog-title">
                        {typeof post.title === 'object' ? post.title[lang] : post.title}
                    </h1>
                    <div className="meta-info">
                        <div className="meta-item">
                            <span className="caption label">Date</span>
                            <span className="caption value">{post.date}</span>
                        </div>
                    </div>
                </header>

                <div className="detail-body">
                    <MarkdownRenderer content={content} basePath={blogPostBase(post)}/>
                </div>

                {/* 💡 UI 개선: 계층 구조와 정밀한 인디케이터가 적용된 목차 구역 */}
                <aside className="blog-aside pc-only">
                    <nav className="toc-nav">
                        <h4 className="toc-title">CONTENTS</h4>
                        <ul className="toc-list">
                            {toc.map((item, index) => (
                                <li 
                                    key={index} 
                                    className={`toc-item depth-${item.depth}`} // depth-2, depth-3 클래스로 여백 제어
                                >
                                    <a
                                        href={`#${item.id}`}
                                        onClick={(e) => handleScroll(e, item.id)}
                                        className={`toc-link ${activeId === item.id ? 'active' : ''}`}
                                    >
                                        {/* 💡 선택된 목차 옆에 생성되는 정갈한 미니멀 인디케이터 선 바인딩 */}
                                        <span className="toc-indicator"></span>
                                        <span className="toc-text">{item.title}</span>
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </nav>
                </aside>

            </article>
        </main>
    );
};

export default BlogDetail;
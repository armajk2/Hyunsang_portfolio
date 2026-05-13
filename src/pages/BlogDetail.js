import React, {useEffect, useState} from 'react';
import {useParams} from 'react-router-dom';
import {blogData} from '../data/blogData';
import {useLanguage} from '../context/LanguageContext';
import MarkdownRenderer from '../components/MarkdownRenderer'; // 규칙이 포함된 렌더러 임포트
import '../styles/markdown.css';

const BlogDetail = () => {
    const {id} = useParams();
    const {lang} = useLanguage();
    const [content, setContent] = useState('');
    const [toc, setToc] = useState([]);
    const [activeId, setActiveId] = useState('');
    const post = blogData.find(b => String(b.id) === id);

    // --- TOC 생성을 위한 유틸리티 로직 ---
    const generateId = (text) => {
        if (!text) 
            return '';
        return text
            .toLowerCase()
            .trim()
            .replace(/\s+/g, '-')
            .replace(/[^\wㄱ-ㅎㅏ-ㅣ가-힣-]/g, '');
    };

    const scrollToId = (targetId) => {
        const element = document.getElementById(targetId);
        if (!element) 
            return;
        const headerOffset = 124;
        const elementPosition = element
            .getBoundingClientRect()
            .top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
        window.scrollTo({top: offsetPosition, behavior: 'smooth'});
        window
            .history
            .pushState(null, null, `#${targetId}`);
    };

    const handleScroll = (e, targetId) => {
        e.preventDefault();
        scrollToId(targetId);
    };

    // --- 데이터 페칭 및 TOC 생성 ---
    useEffect(() => {
        window.scrollTo(0, 0);
        if (post) {
            const folder = post.folder;
            const file = typeof post.fileName === 'object'
                ? post.fileName[lang]
                : post.fileName;
            fetch(`/posts/blog/${folder}/${file}`)
                .then(
                    res => res.ok
                        ? res.text()
                        : Promise.reject()
                )
                .then(text => {
                    setContent(text);
                    // TOC 생성을 위해 헤더(#) 추출
                    const headingRegex = /^##\s+(.*)$/gm;
                    const matches = [];
                    let match;
                    while ((match = headingRegex.exec(text)) !== null) {
                        const title = match[1].trim();
                        matches.push({title, id: generateId(title)});
                    }
                    setToc(matches);
                })
                .catch(() => setContent('Content not available.'));
        }
    }, [post, lang]);

    // --- 스크롤 스파이 로직 ---
    useEffect(() => {
        if (toc.length === 0) 
            return;
        const handleScrollSpy = () => {
            const scrollPosition = window.scrollY;
            const windowHeight = window.innerHeight;
            const fullHeight = document.documentElement.scrollHeight;
            const checkOffset = 160;
            if (scrollPosition + windowHeight >= fullHeight - 50) {
                setActiveId(toc[toc.length - 1].id);
                return;
            }
            let currentId = '';
            for (let i = 0; i < toc.length; i++) {
                const element = document.getElementById(toc[i].id);
                if (element && element.offsetTop - checkOffset <= scrollPosition) {
                    currentId = toc[i].id;
                } else {
                    break;
                }
            }
            if (scrollPosition < 50) {
                setActiveId(
                    toc[0]
                        ?.id
                );
            } else {
                setActiveId(currentId);
            }
        };
        window.addEventListener('scroll', handleScrollSpy);
        handleScrollSpy();
        return() => window.removeEventListener('scroll', handleScrollSpy);
    }, [content, toc]);

    if (!post) 
        return <div className="layout-container">Post not found.</div>;
    
    return (
        <main className="blog-detail-page">
            <article className="layout-container">

                <header className="detail-header">
                    <h1 className="h1 blog-title">
                        {
                            typeof post.title === 'object'
                                ? post.title[lang]
                                : post.title
                        }
                    </h1>
                    <div className="meta-info">
                        <div className="meta-item">

                            <span className="caption label">Date</span>
                            <span className="caption value">{post.date}</span>
                        </div>
                    </div>
                </header>

                {/* 본문 영역: MarkdownRenderer를 사용하여 분리해둔 규칙 적용 */}
                <div className="detail-body">
                    <MarkdownRenderer content={content}/>
                </div>

                {/* Aside 목차 */}
                <aside className="blog-aside pc-only">
                    <nav className="toc-nav">
                        <h4 className="toc-title">CONTENTS</h4>
                        <ul className="toc-list">
                            {
                                toc.map((item, index) => (
                                    <li key={index}>
                                        <a
                                            href={`#${item.id}`}
                                            onClick={(e) => handleScroll(e, item.id)}
                                            className={`toc-link ${activeId === item.id
                                                ? 'active'
                                                : ''}`}>
                                            {item.title}
                                        </a>
                                    </li>
                                ))
                            }
                        </ul>
                    </nav>
                </aside>

            </article>
        </main>
    );
};

export default BlogDetail;
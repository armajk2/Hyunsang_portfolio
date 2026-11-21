import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext'; // 💡 LanguageContext 임포트
import { worksData } from '../data/worksData';
import { blogData } from '../data/blogData';
import { workThumbnail } from '../utils/paths';
import '../styles/Home.css';

const Main = () => {
    // 💡 전역 언어 상태 상태값 추출 (LanguageSwitcher와 동일한 상태 바인딩)
    const { lang } = useLanguage(); 

    const getLatestWorks = (data, count = 3) => {
        if (!data || data.length === 0) return [];
        return [...data]
            .sort((a, b) => {
                const parseDate = (periodStr) => {
                    if (!periodStr) return 0;
                    const datePart = periodStr.split(' - ')[1] || periodStr.split(' - ')[0];
                    const [year, month] = datePart.split('.').map(Number);
                    return year * 100 + (month || 0);
                };
                return parseDate(b.period) - parseDate(a.period);
            })
            .slice(0, count);
    };

    const getLatestBlogs = (data, count = 3) => {
        if (!data || data.length === 0) return [];
        return [...data]
            .sort((a, b) => {
                const dateA = parseInt(a.date.replace(/\./g, ''), 10);
                const dateB = parseInt(b.date.replace(/\./g, ''), 10);
                return dateB - dateA;
            })
            .slice(0, count);
    };

    const latestWorks = getLatestWorks(worksData, 3);
    const latestBlogs = getLatestBlogs(blogData, 3);

    return (
        <main className="main-editorial-v2">
            {/* 좌측 단: 프로필 자산 및 에디토리얼 슬로건 */}
            <div className="editorial-left-space">
                <div className="editorial-profile-box">
                    <img src="/assets/profile/me.webp" alt="Hyunsang Jeong" />
                </div>
                <section className="editorial-statement-block">
                    <p className="hero-slogan-v2">
                        Designing Systems,<br />
                        Not Just Interfaces.
                    </p>
                </section>
            </div>

            {/* 우측 단: 시스템 아카이브 콘텐츠 구성 */}
            <div className="editorial-right-contents">

                {/* 01. 최신 작업 영역 */}
                <section className="editorial-works-block">
                    <div className="block-header-group">
                        <span className="section-index-label">Works For CJ 제일제당</span>
                        <Link to="/works" className="view-all-link">VIEW ALL</Link>
                    </div>

                    <div className="works-peek-grid-v2">
                        {latestWorks.map((work) => (
                            <Link to={`/work/${work.id}`} key={work.id} className="peek-work-card-v2">
                                <div className="peek-thumb-box-v2">
                                    <img src={workThumbnail(work)} alt={work.title} />
                                </div>
                                <div className="peek-work-info-v2">
                                    <span className="peek-work-title-v2">{work.title}</span>
                                    <span className="peek-work-cat-v2">{work.category}</span>
                                </div>
                            </Link>
                        ))}
                    </div>
                </section>

                {/* 02. 최신 블로그 영역 */}
                <section className="editorial-blog-block">
                    <div className="block-header-group">
                        <span className="section-index-label">LATEST BLOGS</span>
                        <Link to="/blog" className="view-all-link">VIEW ALL</Link>
                    </div>

                    <div className="blog-list-rows-v2">
                        {latestBlogs.map((blog) => (
                            <Link to={`/blog/${blog.id}`} key={blog.id} className="blog-row-item-v2">
                                <span className="blog-row-date-v2 num-font">{blog.date}</span>
                                
                                {/* 💡 교정 완료: 전역 lang 컨텍스트 값에 따라 ko/en/ja 동적 세팅 */}
                                <h2 className="blog-row-title-v2">
                                    {blog.title[lang] || blog.title.ko}
                                </h2>
                                
                                <span className="blog-row-arrow-v2">→</span>
                            </Link>
                        ))}
                    </div>
                </section>

                {/* 03. 우측 하단 마감 메타 데이터 */}
                <div className="meta-system-zone-right">
                    <span className="discipline-tag">ISSUED NO. 2026</span>
                </div>

            </div>
        </main>
    );
};

export default Main;
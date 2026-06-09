import React from 'react';
import { Link } from 'react-router-dom';
import { worksData } from '../data/worksData';
import { blogData } from '../data/blogData';
import '../styles/Home.css';

const Main = () => {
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
            {/* 좌측 단: 여백 및 시스템 메타 */}
            <div className="editorial-left-space">
                <div className="meta-system-zone">
                    <span className="discipline-tag">ISSUED NO. <span className="num-font">2026</span></span>
                </div>
            </div>

            {/* 우측 단: 정보 빌드업 */}
            <div className="editorial-right-contents">
                
                {/* 01. 슬로건 선언 */}
                <section className="editorial-statement-block">
                    <p className="hero-slogan-v2">
                        Designing <strong>Systems</strong>,<br />
                        Not Just Interfaces.
                    </p>
                </section>

                {/* 02. 최신 작업 영역 */}
                <section className="editorial-works-block">
                    {/* 💡 UX 개선: 타이틀과 전체보기의 양끝 정렬 구조 */}
                    <div className="block-header-group">
                        <span className="section-index-label">LATEST WORKS</span>
                        <Link to="/works" className="view-all-link">VIEW ALL →</Link>
                    </div>
                    
                    <div className="works-peek-grid-v2">
                        {latestWorks.map((work) => (
                            <Link to={`/work/${work.id}`} key={work.id} className="peek-work-card-v2">
                                <div className="peek-thumb-box-v2">
                                    <img src={`/assets/works/${work.folder}/thumbnail.webp`} alt={work.title} />
                                </div>
                                <div className="peek-work-info-v2">
                                    <span className="peek-work-title-v2">{work.title}</span>
                                    <span className="peek-work-cat-v2">{work.category}</span>
                                </div>
                            </Link>
                        ))}
                    </div>
                </section>

                {/* 03. 최신 블로그 영역 */}
                <section className="editorial-blog-block">
                    {/* 💡 UX 개선: 타이틀과 전체보기의 양끝 정렬 구조 */}
                    <div className="block-header-group">
                        <span className="section-index-label">LATEST LOG ARCHIVE</span>
                        <Link to="/blog" className="view-all-link">VIEW ALL →</Link>
                    </div>

                    <div className="blog-list-rows-v2">
                        {latestBlogs.map((blog) => (
                            <Link to={`/blog/${blog.id}`} key={blog.id} className="blog-row-item-v2">
                                <span className="blog-row-date-v2 num-font">{blog.date}</span>
                                <h2 className="blog-row-title-v2">{blog.title.ko}</h2>
                                <span className="blog-row-arrow-v2">→</span>
                            </Link>
                        ))}
                    </div>
                </section>

            </div>
        </main>
    );
};

export default Main;
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { blogData } from '../data/blogData';
import { useLanguage } from '../context/LanguageContext';

const Blog = () => {
  const { lang } = useLanguage();
  const [currentPage, setCurrentPage] = useState(1);
  const postsPerPage = 10;

  const indexOfLastPost = currentPage * postsPerPage;
  const indexOfFirstPost = indexOfLastPost - postsPerPage;
  const currentPosts = blogData.slice(indexOfFirstPost, indexOfLastPost);
  const totalPages = Math.ceil(blogData.length / postsPerPage);

  return (
    <main className="layout-container blog-page-wrapper">
      <div className="blog-top-spacer"></div>

      <div className="blog-list-container">
        {currentPosts.map((post, idx) => (
          /* post.id가 중복될 경우를 대비해 idx를 조합하여 고유성을 보장합니다 */
          <article key={`post-${post.id}-${idx}`} className="blog-post-item">
            <Link 
              to={`/blog/${post.id}`} 
              className="blog-link-group"
            >
              <h2 className="blog-post-title">
                {typeof post.title === 'object' ? post.title[lang] : post.title}
              </h2>
              
              <p className="caption date-text">
                {post.date}
              </p>
            </Link>
          </article>
        ))}

        {totalPages > 1 && (
          <div className="pagination-wrapper">
            {[...Array(totalPages)].map((_, i) => (
              <button
                /* 페이지네이션 버튼 키를 더 명확하게 지정합니다 */
                key={`page-btn-${i + 1}`}
                onClick={() => {
                  setCurrentPage(i + 1);
                  window.scrollTo(0, 0);
                }}
                className={`pagination-btn ${currentPage === i + 1 ? 'active' : ''}`}
              >
                {i + 1}
              </button>
            ))}
          </div>
        )}
      </div>
    </main>
  );
};

export default Blog;
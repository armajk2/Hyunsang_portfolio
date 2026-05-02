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
    /* 1. style={{...}} 속성을 모두 제거하고 클래스명만 남깁니다 */
    <main className="layout-container blog-page-wrapper">
      
      <div className="blog-top-spacer"></div>

      <div className="blog-list-container">
        {currentPosts.map((post) => (
          <article key={post.id} className="blog-post-item">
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
                key={i}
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
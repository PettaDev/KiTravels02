import React, { useState } from 'react';

export function Blog({ posts }) {
  const [expanded, setExpanded] = useState({});

  const toggle = (title) => {
    setExpanded((prev) => ({ ...prev, [title]: !prev[title] }));
  };

  return (
    <section id="blog" className="section">
      <div className="section-head">
        <p className="eyebrow">Blog</p>
        <h2>Mini blog de viagens</h2>
        <p>Insights rápidos, roteiros e dicas que cabem no seu planejamento.</p>
      </div>
      <div className="blog-grid">
        {posts.map((post) => (
          <div key={post.title} className="card blog-card">
            <p className="news-date">{post.date}</p>
            <h3>{post.title}</h3>
            <p>{post.excerpt}</p>
            {expanded[post.title] && post.content && (
              <p className="blog-details">{post.content}</p>
            )}
            <button
              type="button"
              className="link link-button"
              onClick={() => toggle(post.title)}
            >
              {expanded[post.title] ? 'Ler menos' : 'Ler mais'}
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

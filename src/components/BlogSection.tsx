import { ArrowRight, Bookmark, Check, Clock, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { BLOG_ARTICLES, type BlogArticle } from '../data/atelierData';

const BLOG_TOPICS = ['All', 'Design Notes', 'Planning Guide', 'Floral Couture', 'Hospitality'] as const;

export function BlogSection() {
  const [topic, setTopic] = useState<(typeof BLOG_TOPICS)[number]>('All');
  const [activeArticle, setActiveArticle] = useState<BlogArticle | null>(null);
  const [savedIds, setSavedIds] = useState<string[]>(() => {
    try {
      const stored = localStorage.getItem('do_saved_articles');
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  const filteredArticles =
    topic === 'All'
      ? BLOG_ARTICLES
      : BLOG_ARTICLES.filter((a) => a.category === topic);

  const toggleSaved = (id: string) => {
    setSavedIds((prev) => {
      const next = prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id];
      try {
        localStorage.setItem('do_saved_articles', JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  };

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveArticle(null);
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, []);

  return (
    <section id="journal" className="section section-linen">
      <div className="container">
        <div className="section-header">
          <div>
            <span className="eyebrow">05 · The Atelier Journal</span>
            <h2 className="serif-title section-heading">
              Essays on <em>Design &amp; Hosting</em>
            </h2>
          </div>

          <div className="filter-bar" role="group" aria-label="Filter Journal Topics">
            {BLOG_TOPICS.map((item) => (
              <button
                key={item}
                id={`blog-filter-${item.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
                type="button"
                className={`filter-pill ${topic === item ? 'active' : ''}`}
                onClick={() => setTopic(item)}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <div className="blog-grid">
          {filteredArticles.map((article) => {
            const isSaved = savedIds.includes(article.id);
            return (
              <article key={article.id} className="blog-card">
                <div className="blog-card-img">
                  <img src={article.image} alt={article.title} />
                </div>

                <div className="blog-card-body">
                  <div>
                    <div className="blog-meta-row">
                      <span>{article.category}</span>
                      <span>·</span>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem', color: 'var(--text-muted)' }}>
                        <Clock size={12} /> {article.readTime}
                      </span>
                    </div>

                    <h3 className="blog-card-title">{article.title}</h3>
                    <p className="blog-card-excerpt">{article.excerpt}</p>
                  </div>

                  <div className="blog-card-footer">
                    <span>
                      By {article.author} · {article.date}
                    </span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                      <button
                        type="button"
                        aria-label={isSaved ? 'Remove bookmark' : 'Save article'}
                        onClick={() => toggleSaved(article.id)}
                        style={{
                          background: 'none',
                          border: 'none',
                          cursor: 'pointer',
                          color: isSaved ? 'var(--accent-gold)' : 'var(--text-muted)',
                          display: 'inline-flex',
                          alignItems: 'center',
                        }}
                        title={isSaved ? 'Saved to Reading List' : 'Save for later'}
                      >
                        <Bookmark size={16} fill={isSaved ? 'currentColor' : 'none'} />
                      </button>
                      <button
                        type="button"
                        id={`read-article-${article.id}`}
                        className="text-link-btn"
                        onClick={() => setActiveArticle(article)}
                      >
                        Read Essay <ArrowRight size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {activeArticle && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={activeArticle.title}
          onClick={() => setActiveArticle(null)}
        >
          <article className="modal-panel" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              id="close-article-modal"
              className="modal-close-btn"
              aria-label="Close article"
              onClick={() => setActiveArticle(null)}
            >
              <X size={18} />
            </button>

            <img src={activeArticle.image} alt={activeArticle.title} className="modal-hero-img" />

            <div className="modal-body">
              <div className="blog-meta-row" style={{ marginBottom: '0.85rem' }}>
                <span>{activeArticle.category}</span>
                <span>·</span>
                <span>{activeArticle.date}</span>
                <span>·</span>
                <span>{activeArticle.readTime}</span>
              </div>

              <h3 className="serif-title" style={{ fontSize: 'clamp(1.9rem, 3.6vw, 2.85rem)', marginBottom: '0.8rem' }}>
                {activeArticle.title}
              </h3>

              <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginBottom: '1.85rem' }}>
                Written by <strong style={{ color: 'var(--text-primary)' }}>{activeArticle.author}</strong>, {activeArticle.role}
              </p>

              <div className="article-prose">
                <p>{activeArticle.paragraphs[0]}</p>

                <blockquote className="article-pullquote">{activeArticle.pullQuote}</blockquote>

                {activeArticle.paragraphs.slice(1).map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </div>

              <div
                style={{
                  marginTop: '2rem',
                  padding: '1.5rem',
                  backgroundColor: 'var(--bg-linen)',
                  border: '1px solid var(--border-hairline)',
                }}
              >
                <div
                  style={{
                    fontSize: '0.72rem',
                    letterSpacing: '0.16em',
                    textTransform: 'uppercase',
                    color: 'var(--accent-gold)',
                    marginBottom: '0.75rem',
                  }}
                >
                  Atelier Checklist Takeaways
                </div>
                <ul className="tier-list">
                  {activeArticle.takeaways.map((tip) => (
                    <li key={tip}>
                      <Check size={15} color="var(--accent-gold)" style={{ flexShrink: 0, marginTop: '3px' }} />
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </article>
        </div>
      )}
    </section>
  );
}

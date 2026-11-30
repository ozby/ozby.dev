import { Link } from "react-router-dom";
import { posts } from "#lib/posts";

export function Home() {
  const recent = posts.slice(0, 3);

  return (
    <>
      <section className="hero">
        <h1 className="hero-title">
          <span className="only-light">
            Özberk
            <br />
            Erçin<span className="accent">.</span>
          </span>
          <span className="only-dark">
            Özberk Erçin
            <span className="cursor-block" />
          </span>
        </h1>
        <div className="hero-foot">
          <p className="hero-sub">Software engineer.</p>
          <span className="hero-meta">Berlin</span>
        </div>
      </section>

      <section className="section-block">
        <div className="section-label">
          <span className="only-light label-light">
            Work<span className="slash">/</span>
          </span>
          <span className="only-dark label-dark">$ ls ~/work</span>
        </div>
        <div className="project-grid">
          <a
            href="https://webpresso.ai"
            className="project-card"
            aria-label="webpresso.ai"
            target="_blank"
            rel="noopener noreferrer"
          >
            <div className="project-name">
              <span className="only-dark">webpresso.ai</span>
              <span className="only-light">
                webpresso.ai <span className="arrow">↗</span>
              </span>
            </div>
          </a>
        </div>
      </section>

      {recent.length > 0 && (
        <section className="section-block flush">
          <div className="section-label">
            <span className="only-light label-light">
              Writing<span className="slash">/</span>
            </span>
            <span className="only-dark label-dark">$ tail -f writing.log</span>
          </div>
          <ul className="post-list">
            {recent.map((post) => (
              <li key={post.slug} className="post-item">
                <div className="post-item-top">
                  <Link to={`/writing/${post.slug}`} className="post-link">
                    {post.title}
                  </Link>
                  <time className="post-date" dateTime={post.date}>
                    {post.date}
                  </time>
                </div>
                {post.description !== undefined && post.description !== "" && (
                  <p className="post-description">{post.description}</p>
                )}
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}

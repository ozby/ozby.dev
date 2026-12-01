import { useState } from "react";
import { Link } from "react-router-dom";
import { posts } from "#lib/posts";

export function Nav() {
  const [theme, setTheme] = useState<"light" | "dark">(() => {
    if (typeof document !== "undefined") {
      const attr = document.documentElement.getAttribute("data-theme");
      if (attr === "light" || attr === "dark") return attr;
    }
    if (typeof window !== "undefined" && typeof window.matchMedia === "function") {
      return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    }
    return "light";
  });

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("ozby-theme", next);
    setTheme(next);
  };

  return (
    <nav className="nav">
      <Link to="/" className="nav-logo">
        ozby<span className="nav-logo-tld">.dev</span>
      </Link>
      <div className="nav-links">
        {posts.length > 0 && (
          <Link to="/writing" className="nav-link">
            Writing
          </Link>
        )}
        <a
          href="https://github.com/ozby"
          className="nav-link"
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub
        </a>
        <a
          href="https://linkedin.com/in/ozberk-ercin/"
          className="nav-link"
          target="_blank"
          rel="noopener noreferrer"
        >
          LinkedIn
        </a>
        <button className="nav-link" type="button" onClick={toggleTheme}>
          {theme === "dark" ? "light" : "dark"}
        </button>
      </div>
    </nav>
  );
}

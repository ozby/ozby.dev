import { Link } from "react-router-dom";
import { posts } from "#lib/posts";
import { projects } from "#projects";

const focusAreas = [
  {
    title: "LLM & Agent Infrastructure",
    description:
      "Agent harnesses, MCP tool servers, Temporal workflow orchestration, isolated execution environments, and repo-level verification gates.",
  },
  {
    title: "Cloud & Kubernetes Platforms",
    description:
      "AWS, GCP, and Cloudflare foundations in Terraform and Pulumi. Hybrid Kubernetes clusters, private networking and VPNs, ephemeral PR previews, and local Tilt loops.",
  },
  {
    title: "Data & Product Systems",
    description:
      "Stream and batch pipelines (Flink, Postgres, Elasticsearch), experimentation and A/B testing frameworks, and greenfield backend and web architecture.",
  },
] as const;

const experience = [
  {
    year: "2024–now",
    role: "Independent · Principal Platform & AI Infra",
    note: "Hybrid Kubernetes platforms, Temporal orchestration, multi-cloud IaC, and LLM/agent infrastructure for AI and climate-tech startups. Creator of Webpresso.",
    current: true,
  },
  {
    year: "2022–2023",
    role: "Mymee",
    note: "Consolidated two post-acquisition mobile and backend codebases, CI/CD pipelines, and multinational engineering teams into one unified platform.",
  },
  {
    year: "2018–2022",
    role: "Breakthrough Health · Founding Engineer",
    note: "Architected and built Emilyn across iOS, Android, and cloud backend, growing to 60k+ multiple sclerosis patients through acquisition by Mymee.",
  },
  {
    year: "2016",
    role: "ResearchGate · Senior Software Engineer",
    note: "Growth data and ML pipelines, traffic routing, and A/B experimentation infrastructure as active users doubled to 15M+. Led Hadoop-to-Flink and YUI-to-React migrations.",
  },
  {
    year: "2015",
    role: "SevenSenders · Founding Engineer",
    note: "First engineering hire. Built the AWS infrastructure and logistics tracking platform from zero through first enterprise customers.",
  },
  {
    year: "2013",
    role: "GetYourGuide · Software Engineer",
    note: "Built the in-house A/B testing framework, multi-language Elasticsearch search stack, and conversion pipeline.",
  },
] as const;

function SectionLabel({ title }: { readonly title: string }) {
  return (
    <div className="section-label">
      <span className="only-light label-light">
        {title}
        <span className="slash">/</span>
      </span>
      <span className="only-dark label-dark">{title}</span>
    </div>
  );
}

export function Home() {
  const recent = posts.slice(0, 3);

  return (
    <>
      <section className="hero">
        <p className="hero-kicker">Principal Platform &amp; Infrastructure Engineer</p>
        <h1 className="hero-title">
          <span className="only-light">
            Özberk
            <br />
            Erçin<span className="accent">.</span>
          </span>
          <span className="only-dark">
            Özberk Erçin<span className="accent">.</span>
          </span>
        </h1>
        <div className="hero-foot">
          <p className="hero-sub">
            20+ years building and operating production systems. I work hands-on across cloud
            foundations, Kubernetes, data pipelines, and LLM/agent infrastructure on AWS, GCP, and
            Cloudflare.
          </p>
          <span className="hero-meta">Berlin</span>
        </div>
      </section>

      <section className="section-block">
        <SectionLabel title="Focus" />
        <div className="project-grid">
          {focusAreas.map((area) => (
            <div key={area.title} className="focus-card">
              <div className="focus-title">{area.title}</div>
              <p className="project-desc">{area.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section-block">
        <SectionLabel title="Building" />
        {projects.map((project) => (
          <a
            key={project.slug}
            href={project.url}
            className="work-card"
            target="_blank"
            rel="noopener noreferrer"
          >
            <div className="work-card-head">
              <span className="project-name">{project.name}</span>
              <span className="work-domain">
                {new URL(project.url).hostname} <span className="arrow">↗</span>
              </span>
            </div>
            <p className="project-desc">{project.summary}</p>
            {project.tech.length > 0 && (
              <ul className="tech-chips">
                {project.tech.map((t) => (
                  <li key={t} className="tech-chip">
                    {t}
                  </li>
                ))}
              </ul>
            )}
          </a>
        ))}
      </section>

      <section className="section-block">
        <SectionLabel title="Experience" />
        <div>
          {experience.map((entry) => (
            <div key={`${entry.year}-${entry.role}`} className="career-row">
              <span
                className={`career-year${"current" in entry && entry.current ? " current" : ""}`}
              >
                {entry.year}
              </span>
              <span className="career-role">{entry.role}</span>
              <span className="career-note">{entry.note}</span>
            </div>
          ))}
        </div>
      </section>

      {recent.length > 0 && (
        <section className="section-block">
          <SectionLabel title="Writing" />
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

      <section className="section-block flush">
        <p className="availability-note">
          Available for hands-on principal/staff platform, Kubernetes, and AI infrastructure work,
          advisory, or full-time technical roles. Reach out on{" "}
          <a href="https://linkedin.com/in/ozberk-ercin/" target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>{" "}
          or see code on{" "}
          <a href="https://github.com/ozby" target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          .
        </p>
      </section>
    </>
  );
}

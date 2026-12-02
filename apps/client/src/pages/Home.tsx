import { Link } from "react-router-dom";
import { posts } from "#lib/posts";
import { projects } from "#projects";

const focusAreas = [
  {
    title: "0-to-1 Product Engineering",
    description:
      "Taking early ideas to shipped product across web (React, TypeScript), mobile (iOS & Android), desktop, backend APIs, and AI/agent workflows.",
  },
  {
    title: "Growth, Search & Experimentation",
    description:
      "A/B testing and traffic-experimentation frameworks, organic growth and conversion loops, search on Solr and Elasticsearch, and data/ML pipelines across Hadoop, Hive, Hue, Azkaban, Flink, and Temporal.",
  },
  {
    title: "Cloud & Infrastructure",
    description:
      "AWS, GCP, Cloudflare, Kubernetes, and Terraform/Pulumi when the work calls for owning the platform underneath. Private networking on Tailscale and WireGuard, built around least-privilege access.",
  },
] as const;

const experience = [
  {
    year: "2024–now",
    role: "Independent Builder",
    note: "Building Webpresso and partnering with early-stage AI and climate-tech startups across 0-to-1 products, LLM workflows, Temporal orchestration, and hybrid Kubernetes platforms.",
    current: true,
  },
  {
    year: "2022–2023",
    role: "Mymee · Head of Engineering",
    note: "Merged two post-acquisition mobile products and their multinational and remote engineering teams into one unified iOS and Android product while staying hands-on in the codebase.",
  },
  {
    year: "2018–2022",
    role: "Breakthrough Health · Founding Engineer",
    note: "Built Emilyn from scratch into the #1 multiple sclerosis app on iOS and Android, reaching 60k+ patients before acquisition by Mymee in 2022.",
  },
  {
    year: "2016",
    role: "ResearchGate · Senior Software Engineer",
    note: "Built growth data and ML pipelines, A/B testing, and traffic-experimentation frameworks as organic traffic doubled in two years to 15M+ active users. Led YUI-to-React and Hadoop-to-Flink migrations.",
  },
  {
    year: "2015",
    role: "SevenSenders · Founding Engineer",
    note: "First engineering hire. Built the AWS stack and shipment-tracking MVP from scratch, coordinating multiple freight forwarders and last-mile carriers to land the first customers.",
  },
  {
    year: "2013",
    role: "GetYourGuide · Software Engineer",
    note: "Built the A/B testing framework from scratch, multi-language Elasticsearch, and search conversion improvements.",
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
        <p className="hero-kicker">
          Independent Builder · Product, Growth &amp; Infrastructure · Berlin
        </p>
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
        <p className="hero-tagline">From Geocities in 1999 to Agent Harnesses in 2026</p>
        <div className="hero-foot">
          <p className="hero-sub">
            Builder and problem solver first. Frontend, mobile, or infrastructure engineer when
            needed. Over 20+ years I have taken products from first commit to production, built
            growth and experimentation systems for 15M+ users, and owned whatever layer of the stack
            the problem called for.
          </p>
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
          Available for hands-on principal/staff engineering, 0-to-1 product and AI builds, growth
          systems, or technical advisory. Reach out on{" "}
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

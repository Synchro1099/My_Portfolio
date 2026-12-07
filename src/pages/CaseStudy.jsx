import React from "react";
import { Container, Button } from "react-bootstrap";
import { Link, Navigate, useParams } from "react-router-dom";
import { AiOutlineArrowLeft, AiOutlineMail, AiOutlineLock } from "react-icons/ai";
import SEO from "../components/SEO";
import Reveal from "../components/Reveal";
import { projects } from "../data/projects";
import { mailtoLink } from "../data/contact";

// Full-page case study for any project in src/data/projects.js that has a `caseStudy` block.
const CaseStudy = () => {
  const { projectId } = useParams();
  const project = projects.find((p) => p.id === projectId && p.caseStudy);

  if (!project) {
    return <Navigate to="/project" replace />;
  }

  const cs = project.caseStudy;
  const screenshots = cs.screenshots || [];
  const demoMail = mailtoLink(`Live demo request: ${project.title}`);

  return (
    <>
      <SEO title={cs.seoTitle} description={cs.seoDescription} path={project.caseStudyPath} />
      <Container fluid className="project-section case-study">
        <Container className="case-study-inner">
          <Link to="/project" className="case-study-back">
            <AiOutlineArrowLeft aria-hidden="true" /> All projects
          </Link>

          <header className="case-study-header">
            <span className="project-category-tag">Case study · {project.category}</span>
            <h1 className="case-study-title">{project.title}</h1>
            <p className="case-study-lead">{project.solutionBuilt}</p>

            <div className="case-study-private">
              <p>
                <AiOutlineLock aria-hidden="true" /> {project.privateNote}
              </p>
              <Button href={demoMail} className="btn-primary-hero">
                <AiOutlineMail aria-hidden="true" style={{ marginRight: "8px" }} />
                Email me
              </Button>
            </div>
          </header>

          <Reveal as="section" className="case-study-section" aria-labelledby="cs-problem">
            <h2 id="cs-problem">Problem</h2>
            <p>{cs.problem}</p>
          </Reveal>

          <Reveal as="section" className="case-study-section" aria-labelledby="cs-built">
            <h2 id="cs-built">What I built</h2>
            <div className="case-study-grid">
              {cs.built.map((item) => (
                <div className="case-study-card" key={item.title}>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal as="section" className="case-study-section" aria-labelledby="cs-how">
            <h2 id="cs-how">How it works</h2>
            <ol className="case-study-steps">
              {cs.howItWorks.map((step) => (
                <li key={step.title}>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </li>
              ))}
            </ol>
          </Reveal>

          {screenshots.length > 0 && (
            <Reveal as="section" className="case-study-section" aria-labelledby="cs-screens">
              <h2 id="cs-screens">Screenshots</h2>
              <p className="case-study-note">All screenshots use test data.</p>
              <div className="case-study-shots">
                {screenshots.map((shot) => (
                  <figure key={shot.src}>
                    <img src={shot.src} alt={shot.alt} loading="lazy" decoding="async" />
                    {shot.caption && <figcaption>{shot.caption}</figcaption>}
                  </figure>
                ))}
              </div>
            </Reveal>
          )}

          <Reveal as="section" className="case-study-section" aria-labelledby="cs-tech">
            <h2 id="cs-tech">Tech &amp; decisions</h2>
            <dl className="project-tech-groups">
              {cs.techGroups.map((group) => (
                <div key={group.label}>
                  <dt>{group.label}</dt>
                  <dd>{group.items}</dd>
                </div>
              ))}
            </dl>
            <div className="case-study-grid case-study-grid--two">
              {cs.decisions.map((item) => (
                <div className="case-study-card" key={item.title}>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal as="section" className="case-study-section" aria-labelledby="cs-result">
            <h2 id="cs-result">Result</h2>
            <ul className="project-impact-list case-study-result">
              {cs.result.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className="case-study-role">
              <span className="project-meta-label">My role:</span> {cs.role}
            </p>
          </Reveal>

          <div className="case-study-private case-study-private--end">
            <p>
              <AiOutlineLock aria-hidden="true" /> {project.privateNote}
            </p>
            <Button href={demoMail} className="btn-primary-hero">
              <AiOutlineMail aria-hidden="true" style={{ marginRight: "8px" }} />
              Email me
            </Button>
          </div>
        </Container>
      </Container>
    </>
  );
};

export default CaseStudy;

import React from 'react'
import { Container, Row, Col, Button } from "react-bootstrap";
import { Link } from "react-router-dom";
import Tilt from "react-parallax-tilt";
import Particle from '../components/Particle';
import About from '../components/Home/About';
import Type from '../components/Home/Type';
import CodeWindow from '../components/Home/CodeWindow';
import CountUp from '../components/Home/CountUp';
import TechMarquee from '../components/Home/TechMarquee';
import Process from '../components/Home/Process';
import Reveal from '../components/Reveal';
import SEO from '../components/SEO';
import usePrefersReducedMotion from '../hooks/usePrefersReducedMotion';
import { homeFeaturedProject as featuredProject, homeCaseStudy } from '../data/projects';
import { AiOutlineArrowRight } from "react-icons/ai";
import { SiReact, SiNextdotjs, SiSupabase } from "react-icons/si";

const Home = () => {
  // A logo (no screenshot) is shown on a dark panel instead of edge to edge.
  const isLogo = featuredProject.imgStyle === "logo";
  const reducedMotion = usePrefersReducedMotion();

  return (
    <>
      <SEO
        title="Home"
        path="/"
        description="Jan Mark Pereda is a Full Stack Web Developer building scalable web applications, business systems, and performance-focused digital products."
      />
      <section>
        <Container fluid className="home-section" id="home">
          <Particle />
          <div className="hero-glow hero-glow-one" aria-hidden="true"></div>
          <div className="hero-glow hero-glow-two" aria-hidden="true"></div>
          <Container className="home-content">
            <Row className="align-items-center">
            <Col lg={6} className="hero-text-section">
              <div className="hero-greeting">
                <span className="status-pill">
                  <span className="status-dot" aria-hidden="true"></span>
                  Available for new projects
                </span>
              </div>

              <h1 className="hero-name">
                <span className="hero-name-line">I'm <span className="main-name">Jan Mark Pereda</span></span>
                <span className="hero-name-subtitle">Full Stack Web Developer</span>
              </h1>

              <div className="hero-typewriter">
                <Type />
              </div>

              <div className="hero-description-wrapper">
                <p className="hero-description">
                  I build custom web systems for businesses: inventory and sales, bookings, and event registration with payments.
                </p>

                <p className="hero-description-secondary">
                  Full-stack developer in Pampanga, Philippines. I started in QA and IT support, so I build with testing in mind.
                </p>
              </div>

              <div className="hero-stats">
                <div className="hero-stat-item">
                  <div className="hero-stat-number"><CountUp end={3} /></div>
                  <div className="hero-stat-label">Live client projects</div>
                </div>
                <div className="hero-stat-item">
                  <div className="hero-stat-number"><CountUp end={2860} prefix="~" /></div>
                  <div className="hero-stat-label">Automated tests</div>
                </div>
                <div className="hero-stat-item">
                  <div className="hero-stat-number">$0<span className="hero-stat-unit">/month</span></div>
                  <div className="hero-stat-label">Hosting (Society 22)</div>
                </div>
              </div>

              <div className="hero-buttons">
                <Button
                  as={Link}
                  to="/contact"
                  className="btn-primary-hero"
                >
                  Contact me
                  <AiOutlineArrowRight className="btn-arrow" style={{ marginLeft: "8px" }} />
                </Button>
                <Link to="/resume" className="hero-resume-link">
                  View my resume
                </Link>
              </div>
              <p className="hero-final-message">
                I don't just write code. I understand problems, choose the right technology, and build solutions that create value.
              </p>
            </Col>

            <Col lg={6} className="hero-image-section">
              <div className="hero-image-wrapper">
                <div className="hero-image-background"></div>
                <Tilt
                  tiltEnable={!reducedMotion}
                  glareEnable={!reducedMotion}
                  tiltMaxAngleX={4}
                  tiltMaxAngleY={4}
                  glareMaxOpacity={0.08}
                  glareBorderRadius="16px"
                  className="hero-tilt"
                >
                  <CodeWindow />
                </Tilt>
                <span className="hero-float-badge hero-float-one" aria-hidden="true"><SiReact /> React</span>
                <span className="hero-float-badge hero-float-two" aria-hidden="true"><SiNextdotjs /> Next.js</span>
                <span className="hero-float-badge hero-float-three" aria-hidden="true"><SiSupabase /> Supabase</span>
              </div>
            </Col>
            </Row>
          </Container>
        </Container>

        <TechMarquee />

        <Container fluid className="home-latest-project">
          <Container>
            <Reveal className="home-latest-card spotlight">
              <Link
                to={`/project#${featuredProject.id}`}
                className={isLogo ? "home-latest-media home-latest-media--logo" : "home-latest-media"}
                aria-label={`View ${featuredProject.title} case study`}
              >
                <img
                  src={featuredProject.imgPath}
                  alt={isLogo ? `${featuredProject.title.split(" — ")[0]} logo` : `${featuredProject.title} homepage`}
                  loading="lazy"
                  decoding="async"
                  width="1200"
                  height="750"
                />
              </Link>
              <div>
                <div className="featured-project-badges">
                  <span className="featured-badge">{featuredProject.badge}</span>
                  <span className="featured-category">{featuredProject.category}</span>
                </div>
                <h2>{featuredProject.title}</h2>
                <p className="project-key-outcome">
                  <span className="project-meta-label">Result:</span> {featuredProject.outcome[0]}
                </p>
                <p>{featuredProject.teaser}</p>
                <div className="project-tech-list">
                  {featuredProject.techStack.slice(0, 5).map((tech) => (
                    <span className="project-tech-chip" key={tech}>{tech}</span>
                  ))}
                </div>
                <div className="featured-actions">
                  <Button as={Link} to={`/project#${featuredProject.id}`} className="btn-primary-hero">
                    View Case Study
                    <AiOutlineArrowRight className="btn-arrow" style={{ marginLeft: "8px" }} />
                  </Button>
                  <Button
                    href={featuredProject.demoLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="outline-primary"
                    className="btn-secondary-hero"
                  >
                    Live Site
                  </Button>
                </div>
              </div>
            </Reveal>

            <Reveal className="home-case-link spotlight">
              <div>
                <span className="featured-category">Case study · Private client system</span>
                <h2>{homeCaseStudy.title}</h2>
                <p className="project-key-outcome">
                  <span className="project-meta-label">Result:</span> {homeCaseStudy.outcome[0]}
                </p>
              </div>
              <Button as={Link} to={homeCaseStudy.caseStudyPath} className="btn-primary-hero">
                Read the case study
                <AiOutlineArrowRight className="btn-arrow" style={{ marginLeft: "8px" }} />
              </Button>
            </Reveal>
          </Container>
        </Container>

        <Process />

        <About />
      </section>
    </>
  );
}

export default Home

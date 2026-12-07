import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import ProfilePic from "../../assets/picture.jpg";
import Tilt from "react-parallax-tilt";
import Reveal from "../Reveal";
import usePrefersReducedMotion from "../../hooks/usePrefersReducedMotion";
import {
  AiFillGithub,
  AiOutlineFacebook
} from "react-icons/ai";
import { FaLinkedinIn } from "react-icons/fa";


const About = () => {
  const reducedMotion = usePrefersReducedMotion();

  return (
    <Container fluid className="home-about-section" id="about">
      <Container>
        <Row>
          <Col md={8} className="home-about-description">
            <h2 style={{ fontSize: "2.6em" }}>
               <span className="yellow"> About ME </span> 
            </h2>
              <p className="home-about-body">
                I'm a full-stack web developer from Pampanga, Philippines. I started on the QA and IT support side, most recently as an IT Technical Support intern at Clark Outsourcing (July–October 2026). That showed me how systems fail for real users, so I build with testing in mind.
                <br />
                <br />
                Now I build full-stack web systems for businesses in the Philippines. I work solo from design to handover, back each system with automated tests, and enforce security rules in the database, not just on screen.
              </p>

              <Reveal className="experience-summary-card spotlight">
                <h3 className="experience-title">Experience</h3>
                <ul className="experience-summary-list">
                  <li>
                    <strong>IT Technical Support Intern, Clark Outsourcing</strong> (Jul–Oct 2026): hardware, network and remote support for Windows and macOS users, tracked through a ticketing system.
                  </li>
                  <li>
                    <strong>Inventory &amp; sales system for a jewelry business</strong>: built solo, delivered in 2 phases, now in client acceptance testing. About 2,860 unit tests.
                  </li>
                  <li>
                    <strong>S-Villa venue booking platform</strong>: built solo and live. Double-bookings are blocked by the database; 156 automated tests.
                  </li>
                  <li>
                    <strong>Society 22 event registration &amp; payment platform</strong>: built solo and live on the brand's own domain, on serverless hosting.
                  </li>
                  <li>
                    <strong>Full Stack Web Developer, MSTCONNECT</strong> (2022–2023)
                  </li>
                  <li>
                    <strong>Freelance Web Developer, Spinhub</strong> (2019–2023)
                  </li>
                </ul>
              </Reveal>


          </Col>
          <Col md={4} className="myAvtar">
            <Tilt tiltEnable={!reducedMotion}>
              <img src={ProfilePic} className="img-fluid" alt="Portrait of Jan Mark Pereda" loading="lazy" decoding="async" />
            </Tilt>
          </Col>
        </Row>
        <Row>
          <Col md={12} className="home-about-social">
            <h3>FIND ME ON</h3>
            <p>
              Feel free to <span className="yellow">connect</span> with me.
            </p>
            <ul className="home-about-social-links">
              <li className="social-icons">
                <a
                  href="https://github.com/Synchro1099"
                  target="_blank"
                  rel="noreferrer"
                  className="icon-colour home-social-icons"
                  aria-label="github"
                >
                  <AiFillGithub />
                </a>
              </li>
              <li className="social-icons">
                <a
                  href="https://www.facebook.com/pereda.janmark"
                  target="_blank"
                  rel="noreferrer"
                  className="icon-colour home-social-icons"
                  aria-label="facebook"
                >
                  <AiOutlineFacebook />
                </a>
              </li>
              <li className="social-icons">
                <a
                  href="https://www.linkedin.com/in/jan-mark-pereda-209806262/"
                  target="_blank"
                  rel="noreferrer"
                  className="icon-colour home-social-icons"
                  aria-label="linkedin"
                >
                  <FaLinkedinIn />
                </a>
              </li>
            </ul>
          </Col>
        </Row>
      </Container>
    </Container>
  );
}

export default About;

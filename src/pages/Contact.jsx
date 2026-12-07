import React from 'react'
import { Container, Button } from "react-bootstrap";
import { AiOutlineMail, AiFillGithub, AiOutlineFacebook } from "react-icons/ai";
import { FaLinkedinIn } from "react-icons/fa";
import Particle from '../components/Particle';
import ContactForm from '../components/Contact/Contact';
import Reveal from "../components/Reveal";
import SEO from '../components/SEO';
import { CONTACT_EMAIL, mailtoLink } from '../data/contact';

const Contact = () => {
  return (
    <div className="contact-page">
      <SEO
        title="Contact"
        path="/contact"
        description="Contact Jan Mark Pereda about a custom web system for your business, freelance projects, or full-stack developer roles."
      />
      <Particle />
      <div className="contact-hero-section">
        <Container>
          <Reveal className="contact-hero-content">
            <div className="contact-hero-badge">CONTACT</div>
            <h1 className="contact-hero-title">
              Let's <span className="contact-hero-accent">Build Something Valuable</span>
            </h1>
            <p className="contact-hero-description">
              Tell me what your business needs, your timeline, and your scope. Email is the fastest way to reach me.
            </p>

            <div className="contact-email-card">
              <a href={mailtoLink()} className="contact-email-address">
                {CONTACT_EMAIL}
              </a>
              <Button href={mailtoLink("Project inquiry")} className="btn-primary-hero">
                <AiOutlineMail aria-hidden="true" style={{ marginRight: "8px" }} />
                Email me
              </Button>
            </div>
          </Reveal>
        </Container>
      </div>

      <Container className="contact-form-section">
        <Reveal delay={120}>
          <h2 className="contact-form-heading">Or send a message here</h2>
          <ContactForm />
        </Reveal>
      </Container>

      <Container className="contact-social-section">
        <h2 className="contact-elsewhere-heading">Also on</h2>
        <ul className="contact-elsewhere-links">
          <li>
            <a href="https://www.linkedin.com/in/jan-mark-pereda-209806262/" target="_blank" rel="noopener noreferrer">
              <FaLinkedinIn aria-hidden="true" /> LinkedIn
            </a>
          </li>
          <li>
            <a href="https://github.com/Synchro1099" target="_blank" rel="noopener noreferrer">
              <AiFillGithub aria-hidden="true" /> GitHub
            </a>
          </li>
          <li>
            <a href="https://www.facebook.com/pereda.janmark" target="_blank" rel="noopener noreferrer">
              <AiOutlineFacebook aria-hidden="true" /> Facebook
            </a>
          </li>
        </ul>
      </Container>
    </div>
  )
}

export default Contact

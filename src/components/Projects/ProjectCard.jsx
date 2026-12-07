import React, { useState } from "react";
import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
import { Link } from "react-router-dom";
import { CgWebsite } from "react-icons/cg";
import { AiOutlineFileText, AiOutlineLock } from "react-icons/ai";

const ProjectCard = (props) => {
  const [showModal, setShowModal] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);

  const openModal = () => setShowModal(true);
  const closeModal = () => setShowModal(false);

  const summaryText = props.solutionBuilt || props.businessProblem || props.description || "";
  const keyOutcome = props.outcome && props.outcome[0];
  // The card shows up to 6 tags; the case study lists the full stack.
  const cardTech = (props.techStack || []).slice(0, 6);
  const isLogo = props.imgStyle === "logo";

  return (
    <>
      <Card className="project-card-view spotlight">
        <div className={isLogo ? "project-card-media project-card-media--logo" : "project-card-media"}>
          {!props.imgPath ? (
            <div className="project-card-fallback project-card-fallback--text" aria-hidden="true">
              {props.mediaLabel || props.title}
            </div>
          ) : imgFailed ? (
            <div className="project-card-fallback" aria-hidden="true">
              {props.title}
            </div>
          ) : (
            <Card.Img
              variant="top"
              src={props.imgPath}
              alt={isLogo ? `${props.title.split(" — ")[0]} logo` : `${props.title} project preview`}
              width="800"
              height="450"
              loading="lazy"
              decoding="async"
              onError={() => setImgFailed(true)}
            />
          )}
        </div>
        <Card.Body className="project-card-body">
          {props.category && <span className="project-category-tag">{props.category}</span>}
          <Card.Title as="h3" className="project-card-title">{props.title}</Card.Title>

          {keyOutcome && (
            <p className="project-key-outcome">
              <span className="project-meta-label">Result:</span> {keyOutcome}
            </p>
          )}

          <Card.Text className="project-summary-text">{summaryText}</Card.Text>

          {cardTech.length > 0 && (
            <div className="project-tech-list">
              {cardTech.map((tech) => (
                <span className="project-tech-chip" key={tech}>{tech}</span>
              ))}
            </div>
          )}

          {props.privateNote && (
            <p className="project-private-note">
              <AiOutlineLock aria-hidden="true" /> {props.privateNote}
            </p>
          )}

          <div className="project-actions-row">
            {props.caseStudyPath ? (
              <Button
                as={Link}
                to={props.caseStudyPath}
                variant="outline-primary"
                className="project-case-btn"
                aria-label={`Read case study for ${props.title}`}
              >
                <AiOutlineFileText /> &nbsp;Case Study
              </Button>
            ) : (
              <Button
                variant="outline-primary"
                className="project-case-btn"
                onClick={openModal}
                aria-label={`Read case study for ${props.title}`}
              >
                <AiOutlineFileText /> &nbsp;Case Study
              </Button>
            )}
            {props.demoLink && (
              <Button
                variant="primary"
                href={props.demoLink}
                target="_blank"
                rel="noopener noreferrer"
                className="project-demo-btn"
                aria-label={`Open live site for ${props.title}`}
              >
                <CgWebsite /> &nbsp;Live Site
              </Button>
            )}
          </div>
        </Card.Body>
      </Card>

      {!props.caseStudyPath && (
        <Modal show={showModal} onHide={closeModal} size="lg" centered className="project-modal">
          <Modal.Header closeButton>
            <Modal.Title>{props.title}</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            {props.category && <span className="project-category-tag">{props.category}</span>}

            {props.businessProblem && (
              <section className="project-modal-section">
                <h4>The Problem</h4>
                <p>{props.businessProblem}</p>
              </section>
            )}

            {props.solutionBuilt && (
              <section className="project-modal-section">
                <h4>The Solution</h4>
                <p>{props.solutionBuilt}</p>
              </section>
            )}

            {props.contribution && (
              <section className="project-modal-section">
                <h4>My Contribution</h4>
                <p>{props.contribution}</p>
              </section>
            )}

            {props.outcome && props.outcome.length > 0 && (
              <section className="project-modal-section">
                <h4>Outcome</h4>
                <ul className="project-impact-list">
                  {props.outcome.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>
            )}

            {props.customerFeatures && (
              <section className="project-modal-section">
                <h4>{props.customerTitle || "Customer Side"}</h4>
                <ul className="project-impact-list">
                  {props.customerFeatures.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>
            )}

            {props.ownerFeatures && (
              <section className="project-modal-section">
                <h4>Owner Portal</h4>
                <ul className="project-impact-list">
                  {props.ownerFeatures.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>
            )}

            {props.highlights && (
              <section className="project-modal-section">
                <h4>Technical Highlights</h4>
                <ul className="project-impact-list">
                  {props.highlights.map((item) => (
                    <li key={item.title}>
                      <strong>{item.title}:</strong> {item.text}
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {props.hardening && (
              <section className="project-modal-section">
                <h4>{props.hardening.title}</h4>
                <ul className="project-impact-list">
                  {props.hardening.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>
            )}

            {props.techGroups ? (
              <section className="project-modal-section">
                <h4>Technology</h4>
                <dl className="project-tech-groups">
                  {props.techGroups.map((group) => (
                    <div key={group.label}>
                      <dt>{group.label}</dt>
                      <dd>{group.items}</dd>
                    </div>
                  ))}
                </dl>
              </section>
            ) : (
              props.techStack && props.techStack.length > 0 && (
                <section className="project-modal-section">
                  <h4>Technology</h4>
                  <div className="project-tech-list">
                    {props.techStack.map((tech) => (
                      <span className="project-tech-chip" key={tech}>{tech}</span>
                    ))}
                  </div>
                </section>
              )
            )}
          </Modal.Body>
          <Modal.Footer>
            {props.demoLink && (
              <Button
                variant="primary"
                href={props.demoLink}
                target="_blank"
                rel="noopener noreferrer"
              >
                <CgWebsite /> &nbsp;Visit Live Site
              </Button>
            )}
            <Button variant="secondary" onClick={closeModal}>
              Close
            </Button>
          </Modal.Footer>
        </Modal>
      )}
    </>
  );
};

export default ProjectCard;

import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import ProjectCard from "../ui/ProjectCard";
import "../styles/projects.css";

function Projects() {
  return (
    <section id="projects" className="projects-section">
      <Container>
        <div className="section-title">
          <h2>Featured Projects</h2>
          <p>Some of my recent works</p>
        </div>

        
<Row className="g-4 justify-content-center">
          <Col md={6} lg={6}>
            <ProjectCard
              title="Portfolio Builder"
              description="An animated portfolio platform featuring theme switching, responsive layouts, reusable components, and modern UI interactions."
              github="https://github.com/SaiTej-G7/Saitejaportfolio"
              live="https://saitejagtportfolio.vercel.app/"
            />
          </Col>

          <Col md={6} lg={6}>
            <ProjectCard
              title="Finance Dashboard"
              description="A full-stack financial analytics dashboard featuring authentication, responsive charts, and real-time data visualization."
              github="https://github.com/SaiTej-G7/finance-dashboard1"
              live="https://finance-dashboard1-gt.vercel.app/"
            />
          </Col>

         <Col md={6} lg={6}>
            <ProjectCard
              title="Serene Salon Business"
              description="A modern business website built with React and Bootstrap featuring responsive layouts, service showcases, and an elegant user experience."
              github="https://github.com/SaiTej-G7/serenesalon"
              live="https://serenesalon.vercel.app/"
            />
          </Col>
        
        <Col md={6} lg={6}>
            <ProjectCard
              title="Responsive Wedding Invitation"
              description="A beautifully designed digital wedding invitation website with smooth animations, responsive design, and interactive event details."
              github="https://github.com/SaiTej-G7/wedding-invitation"
              live="https://vjweddinginvitation.vercel.app/"
            />
          </Col>
        </Row>
      </Container>
    </section>
  );
}

export default Projects;

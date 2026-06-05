import React, { useRef, useEffect } from "react";
import { Container, Row, Col, Button } from "react-bootstrap";
import { TypeAnimation } from "react-type-animation";
import profile from "../assets/profile.webp";

import {
  FaReact,
  FaNodeJs,
  FaGithub,
  FaHtml5,
  FaCss3Alt,
  FaBootstrap,
  FaGit,
} from "react-icons/fa";

import { SiJavascript, SiMongodb, SiExpress } from "react-icons/si";

import "../styles/hero.css";
import { initOrbitAnimation } from "../animations/orbitanimation";

function Hero() {
  const orbitRef = useRef(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      initOrbitAnimation();
    }, 300);

    return () => clearTimeout(timer);
  }, []);

  const handleMouseMove = (e) => {
    const rect = orbitRef.current.getBoundingClientRect();

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const moveX = (x - centerX) / 25;
    const moveY = (y - centerY) / 25;

    const icons = orbitRef.current.querySelectorAll(".tech-icon");

    icons.forEach((icon) => {
      icon.style.transform += ` translate(${moveX}px, ${moveY}px)`;
    });
  };

  const resetIcons = () => {
    const icons = orbitRef.current.querySelectorAll(".tech-icon");

    icons.forEach((icon) => {
      icon.style.transform = "";
    });
  };

  return (
    <section id="hero" className="hero-section">
      <Container>
        <Row className="align-items-center">
          <Col lg={6} className="hero-text">
            <h1 className="hero-title">
              Hi, I'm <span className="hero-name">Sai Tej</span>
            </h1>

            <h2 className="hero-role">
              <TypeAnimation
                sequence={[
                  "Full Stack Developer",
                  2000,
                  "React Developer",
                  2000,
                  "MERN Stack Engineer",
                  2000,
                  "UI/UX Enthusiast",
                  2000,
                ]}
                speed={50}
                repeat={Infinity}
              />
            </h2>

            <p className="hero-description">
              Passionate about building modern web applications with clean UI,
              scalable architecture and great user experience.<br></br>This
              interactive portfolio featuring physics-based motion UI and
              advanced animation systems.
            </p>

            <div className="hero-buttons">
              <Button href="#projects" className="btn-primary-custom">View Projects</Button>
              <Button href="/SaiTejGResume.pdf" download className="btn-outline-custom">Resume</Button>
            </div>
          </Col>

          {/* HERO IMAGE */}

          <Col lg={6}>
            <div
              className="hero-image-wrapper"
              ref={orbitRef}
              onMouseMove={handleMouseMove}
              onMouseLeave={resetIcons}
            >
              {/* Orbital Rings */}

              <div className="orbit-ring ring-1"></div>
              <div className="orbit-ring ring-2"></div>

              <div className="hero-image">
                <img
                  src={profile}
                  alt="Sai Tej - Full Stack Developer"
                  loading="eager"
                  decoding="async"
                />
              </div>

              <FaReact className="tech-icon react" />
              <SiJavascript className="tech-icon js" />
              <FaNodeJs className="tech-icon node" />
              <FaGithub className="tech-icon github" />
              <FaHtml5 className="tech-icon html" />
              <FaCss3Alt className="tech-icon css" />
              <FaBootstrap className="tech-icon bootstrap" />
              <SiMongodb className="tech-icon mongo" />
              <SiExpress className="tech-icon express" />
              <FaGit className="tech-icon git" />
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
}

export default Hero;

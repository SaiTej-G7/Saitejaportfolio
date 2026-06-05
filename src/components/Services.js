import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { motion } from "framer-motion";
import { FaReact, FaServer, FaLaptopCode } from "react-icons/fa";

import "../styles/services.css";

const services = [
  {
    icon: <FaLaptopCode />,
    title: "Full Stack Development",
    desc: "Building scalable MERN stack web applications with modern UI, secure APIs and optimized performance.",
  },

  {
    icon: <FaReact />,
    title: "Frontend Development",
    desc: "Creating responsive and interactive interfaces using React, Bootstrap and modern UI/UX principles.",
  },

  {
    icon: <FaServer />,
    title: "Backend & API Development",
    desc: "Developing secure REST APIs with Node.js, Express and MongoDB for scalable web applications.",
  },
];

function Services() {
  return (
    <section id="services" className="services-section">
      <Container>
        <div className="section-title">
          <h2>Services</h2>
          <p>What I can build for you</p>
        </div>

        <Row>
          {services.map((service, index) => (
            <Col md={4} key={index}>
              <motion.div
                className="service-card"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                viewport={{ once: true }}
              >
                <div className="service-icon">{service.icon}</div>

                <h3>{service.title}</h3>

                <p>{service.desc}</p>
              </motion.div>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}

export default Services;

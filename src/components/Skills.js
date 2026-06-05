import React from "react";
import { Container } from "react-bootstrap";
import { motion } from "framer-motion";

import {
  FaReact,
  FaHtml5,
  FaCss3Alt,
  FaBootstrap,
  FaNodeJs,
  FaGit,
  FaGithub,
} from "react-icons/fa";

import { SiJavascript, SiMongodb, SiExpress } from "react-icons/si";

import "../styles/skills.css";

const skillCategories = [
  {
    title: "Frontend",
    skills: [
      { icon: <FaReact className="react" />, name: "React" },
      { icon: <FaBootstrap className="bootstrap" />, name: "Bootstrap" },
      { icon: <SiJavascript className="javascript" />, name: "JavaScript" },
      { icon: <FaHtml5 className="html" />, name: "HTML5" },
      { icon: <FaCss3Alt className="css" />, name: "CSS3" },
    ],
  },
  {
    title: "Backend",
    skills: [
      { icon: <FaNodeJs className="node" />, name: "Node.js" },
      { icon: <SiExpress className="express" />, name: "Express.js" },
    ],
  },
  {
    title: "Database",
    skills: [{ icon: <SiMongodb className="mongo" />, name: "MongoDB" }],
  },
  {
    title: "Tools",
    skills: [
      { icon: <FaGit className="git" />, name: "Git" },
      { icon: <FaGithub className="github" />, name: "GitHub" },
    ],
  },
];

function Skills() {
  return (
    <section id="skills" className="skills-section">
      <Container>
        <div className="section-title">
          <h2>Skills</h2>

          <p>Technologies I work with</p>
        </div>

        {/* FRONTEND */}

        <div className="frontend-row">
          <h3>Frontend</h3>

          <div className="frontend-grid">
            {skillCategories[0].skills.map((skill, i) => (
              <motion.div
                key={i}
                className="skill-card"
                data-skill={skill.name.toLowerCase()}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="skill-icon">{skill.icon}</div>

                <span>{skill.name}</span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* SECOND ROW */}

        <div className="skills-columns">
          {skillCategories.slice(1).map((category, index) => (
            <div key={index} className="skill-column">
              <h3>{category.title}</h3>

              <div className="skills-grid">
                {category.skills.map((skill, i) => (
                  <motion.div
                    key={i}
                    className="skill-card"
                    data-skill={skill.name.toLowerCase()}
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: i * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <div className="skill-icon">{skill.icon}</div>

                    <span>{skill.name}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

export default Skills;

import React, { useEffect, useState } from "react";
import { Container, Nav, Navbar } from "react-bootstrap";
import { FaMoon, FaSun } from "react-icons/fa";
import { useTheme } from "../context/ThemeContext";
import "../styles/navbar.css";

function CustomNavbar() {
  const { theme, toggleTheme } = useTheme();

  const [shrink, setShrink] = useState(false);
  const [active, setActive] = useState("");

  /* NAVBAR SHRINK + ACTIVE LINK */

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 60) {
        setShrink(true);
      } else {
        setShrink(false);
      }

      const sections = document.querySelectorAll("section");

      sections.forEach((sec) => {
        const top = window.scrollY;
        const offset = sec.offsetTop - 120;
        const height = sec.offsetHeight;
        const id = sec.getAttribute("id");

        if (top >= offset && top < offset + height) {
          setActive(id);
        }
      });
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  /* SCROLL TO TOP */

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // scroll progessbar

  useEffect(() => {
    const progress = document.querySelector(".scroll-progress");

    if (!progress) return;

    const handleScroll = () => {
      const height = document.documentElement.scrollHeight - window.innerHeight;

      const scrolled = (window.scrollY / height) * 100;

      progress.style.width = scrolled + "%";
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <Navbar
      expand="lg"
      fixed="top"
      className={`glass-navbar floating-navbar ${shrink ? "navbar-shrink" : ""}`}
    >
      <Container className="navbar-container">
        {/* LOGO */}

        <Navbar.Brand className="logo-text logo-animate" onClick={scrollToTop}>
          <span className="gradient-text">My Portfolio</span>
        </Navbar.Brand>

        {/* RIGHT SIDE CONTROLS */}

        {/* COLLAPSE MENU */}

        <Navbar.Collapse id="main-navbar">
          <Nav className="ms-auto align-items-center nav-links">
            <Nav.Link
              href="#skills"
              className={active === "skills" ? "active-nav" : ""}
            >
              Skills
            </Nav.Link>

            <Nav.Link
              href="#projects"
              className={active === "projects" ? "active-nav" : ""}
            >
              Projects
            </Nav.Link>

            <Nav.Link
              href="#contact"
              className={active === "contact" ? "active-nav" : ""}
            >
              Contact
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>

        <div className="navbar-right">
          {/* THEME TOGGLE */}

          <button
            onClick={toggleTheme}
            className="theme-toggle"
            aria-label="Toggle dark mode"
          >
            {theme === "light" ? <FaMoon size={20} /> : <FaSun size={20} />}
          </button>

          {/* HAMBURGER */}

          <Navbar.Toggle
            aria-controls="main-navbar"
            aria-label="Toggle navigation"
          />
        </div>
      </Container>
      <div className="scroll-progress"></div>
    </Navbar>
  );
}

export default CustomNavbar;

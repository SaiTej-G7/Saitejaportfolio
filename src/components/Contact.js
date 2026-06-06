import React, { useRef, useState } from "react";
import { Container, Row, Col } from "react-bootstrap";
import emailjs from "@emailjs/browser";

import { FaLinkedin, FaGithub, FaEnvelope, FaArrowUp, FaWhatsapp } from "react-icons/fa";

import "../styles/contact.css";

function Contact() {
  const form = useRef();

  /* toast message */
  const [toast, setToast] = useState("");

  /* loading state */
  const [loading, setLoading] = useState(false);

  /* ================= SEND EMAIL ================= */

  const sendEmail = (e) => {
    e.preventDefault();

    setLoading(true);
    setToast("Sending message...");

    emailjs
      .sendForm(
        "service_zncr3lt",
        "template_9pwwjlu",
        form.current,
        "mG5VQAHoue1XMEwjx",
      )

      .then(() => {
        /* auto reply */

        emailjs.sendForm(
          "service_zncr3lt",
          "template_kdb26pk",
          form.current,
          "mG5VQAHoue1XMEwjx",
        );

        setLoading(false);
        setToast("Message sent successfully!");

        form.current.reset();

        /* hide toast */

        setTimeout(() => {
          setToast("");
        }, 5000);
      })

      .catch(() => {
        setLoading(false);
        setToast("Failed to send message");

        setTimeout(() => {
          setToast("");
        }, 5000);
      });
  };

  /* ================= SCROLL TOP ================= */

  const scrollTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <section id="contact" className="contact-section">
      <Container>
        <div className="section-title">
          <h2>Contact</h2>

          <p>Let's build something great together</p>
        </div>

        <Row>
          {/* ================= LEFT CONTACT INFO ================= */}

          <Col md={5}>
            <div className="contact-info">
              <h3>Get in Touch</h3>

              <p>
                Have a project idea or collaboration in mind? Send me a message
                and let's discuss it.
              </p>

              <div className="contact-links">
                <a href="mailto:gsaitej97@gmail.com">
                  <FaEnvelope /> gsaitej97@gmail.com
                </a>

                <a href="https://wa.me/918686606011" target="_blank" rel="noreferrer">
                  <FaWhatsapp /> Click here to Chat with me
                </a>

                <a href="https://www.linkedin.com/in/sai-teja-gollapalli-538281215" target="_blank" rel="noreferrer">
                  <FaLinkedin /> LinkedIn
                </a>

                <a href="https://github.com/SaiTej-G7" target="_blank" rel="noreferrer">
                  <FaGithub /> GitHub
                </a>

                <button onClick={scrollTop} className="portfolio-btn">
                  <FaArrowUp /> Portfolio
                </button>
              </div>
            </div>
          </Col>

          {/* ================= RIGHT CONTACT FORM ================= */}

          <Col md={7}>
            <div className="contact-form-wrapper">
              {/* GLASS TOAST ABOVE FORM */}

              {toast && <div className="contact-toast">{toast}</div>}

              <form ref={form} onSubmit={sendEmail} className="contact-form">
                <input
                  type="text"
                  name="user_name"
                  placeholder="Your Name"
                  required
                />

                <input
                  type="email"
                  name="user_email"
                  placeholder="Your Email"
                  required
                />

                <select name="subject" required>
                  <option value="">Select Subject</option>

                  <option value="Freelance Project">Freelance Project</option>

                  <option value="Job Opportunity">Job Opportunity</option>

                  <option value="Collaboration">Collaboration</option>

                  <option value="General Inquiry">General Inquiry</option>

                  <option value="Other">Other</option>
                </select>

                <textarea
                  name="message"
                  rows="5"
                  placeholder="Your Message"
                  required
                />

                <button type="submit" disabled={loading}>
                  {loading ? (
                    <span className="btn-loading">
                      <span className="spinner"></span>
                      Sending...
                    </span>
                  ) : (
                    "Send Message"
                  )}
                </button>
              </form>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
}

export default Contact;

import React from "react";
import { Container } from "react-bootstrap";
import "../styles/footer.css";

function Footer() {

return (

<footer className="footer">

<Container>

<div className="footer-content">

<p className="footer-tagline">
Crafting modern web experiences with clean UI and scalable code.
</p>

<p className="footer-copy">
© {new Date().getFullYear()} All Rights Reserved, Developed by Sai Tej with love and passion.
</p>

</div>

</Container>

</footer>

);

}

export default Footer;
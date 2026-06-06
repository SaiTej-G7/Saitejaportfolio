import CustomNavbar from "./components/Navbar";
import CustomCursor from "./components/CustomCursor";
import React, { Suspense, lazy } from "react";

function App() {
  const Hero = lazy(() => import("./components/Hero"));
  const Skills = lazy(() => import("./components/Skills"));
  const Projects = lazy(() => import("./components/Projects"));
  const Contact = lazy(() => import("./components/Contact"));
  const Footer = lazy(() => import("./components/Footer"));

  return (
    <>
      
        <Suspense fallback={<div>Portfolio loading</div>}>
           <CustomCursor />
           <CustomNavbar />
           <Hero/>
           <Skills/>
           <Projects/>
           <Contact/>
           <Footer/>
        </Suspense>
    </>
  );
}

export default App;

import { useEffect } from "react";
import gsap from "gsap";
import "../styles/cursor.css";

export default function CustomCursor() {

  useEffect(() => {

    const cursor = document.querySelector(".cursor-dot");
    const ring = document.querySelector(".cursor-ring");

    if (!cursor || !ring) return;

    /* -------------------------
       CURSOR MOVEMENT
    -------------------------- */

    window.addEventListener("mousemove",(e)=>{

      const x = e.clientX;
      const y = e.clientY;

      gsap.set(cursor,{x,y});

      gsap.to(ring,{
        x,
        y,
        duration:.25,
        ease:"power2.out"
      });

    });

    /* -------------------------
       MAGNETIC ELEMENTS
    -------------------------- */

    const magnetic = document.querySelectorAll(
      "button, .skill-card, .tech-icon"
    );

    magnetic.forEach(el => {

      el.addEventListener("mousemove",(e)=>{

        const rect = el.getBoundingClientRect();

        const x = e.clientX - rect.left - rect.width/2;
        const y = e.clientY - rect.top - rect.height/2;

        gsap.to(el,{
          x:x*0.15,
          y:y*0.15,
          duration:.3,
          ease:"power2.out"
        });

        gsap.to(ring,{scale:1.8,duration:.25});

      });

      el.addEventListener("mouseleave",()=>{

        gsap.to(el,{
          x:0,
          y:0,
          duration:.4,
          ease:"power3.out"
        });

        gsap.to(ring,{scale:1,duration:.25});

      });

    });

    /* -------------------------
       POINTER MODE
    -------------------------- */

    const pointerTargets = document.querySelectorAll(
      "a, button, .project-card"
    );

    pointerTargets.forEach(el => {

      el.addEventListener("mouseenter",()=>{

        document.body.classList.add("cursor-pointer");

      });

      el.addEventListener("mouseleave",()=>{

        document.body.classList.remove("cursor-pointer");

      });

    });

    /* -------------------------
       TEXT MODE
    -------------------------- */

    const textTargets = document.querySelectorAll(
      "input, textarea"
    );

    textTargets.forEach(el => {

      el.addEventListener("mouseenter",()=>{

        document.body.classList.add("cursor-text");

      });

      el.addEventListener("mouseleave",()=>{

        document.body.classList.remove("cursor-text");

      });

    });

  }, []);

  return (
    <>
      <div className="cursor-dot"></div>
      <div className="cursor-ring"></div>
    </>
  );

}
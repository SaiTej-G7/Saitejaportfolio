import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function initOrbitAnimation() {
  const hero = document.querySelector(".hero-image-wrapper");
  const icons = document.querySelectorAll(".tech-icon");
  const skillCards = document.querySelectorAll(".skill-card");
  const rings = document.querySelectorAll(".orbit-ring");

  if (!hero || !icons.length || !skillCards.length) return;

  /* ---------------------------------
   HERO INTRO ANIMATION
---------------------------------- */

  const avatar = document.querySelector(".hero-image img");

  const introTL = gsap.timeline();

  introTL
    .from(avatar, {
      scale: 0.6,
      opacity: 0,
      duration: 0.9,
      ease: "power3.out",
    })

    .from(
      rings,
      {
        scale: 0.8,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: "power2.out",
      },
      "-=0.4",
    )

    .from(
      icons,
      {
        opacity: 0,
        scale: 0.6,
        duration: 0.6,
        stagger: 0.08,
        ease: "back.out(1.7)",
      },
      "-=0.4",
    );
  /* ---------------------------------
     ICON DEPTH FLOAT (subtle 3D feel)
  ---------------------------------- */

  icons.forEach((icon) => {
    gsap.to(icon, {
      scale: 0.95 + Math.random() * 0.15,
      duration: 3 + Math.random() * 2,
      yoyo: true,
      repeat: -1,
      ease: "sine.inOut",
    });
  });

  /* ---------------------------------
     MAGNETIC CURSOR EFFECT
  ---------------------------------- */

  hero.addEventListener("mousemove", (e) => {
    const rect = hero.getBoundingClientRect();

    const mx = e.clientX - rect.left - rect.width / 2;
    const my = e.clientY - rect.top - rect.height / 2;

    icons.forEach((icon) => {
      gsap.to(icon, {
        x: mx * 0.02,
        y: my * 0.02,
        duration: 0.5,
        ease: "power2.out",
      });
    });

    /* ring parallax */

    gsap.to(rings, {
      x: mx * 0.01,
      y: my * 0.01,
      duration: 0.6,
      ease: "power2.out",
    });
  });

  /* ---------------------------------
     HERO → SKILLS ICON FLIGHT
  ---------------------------------- */

  ScrollTrigger.create({
    trigger: "#hero",
    start: "bottom center",

    onLeave: () => {
      icons.forEach((icon, index) => {
        const card = skillCards[index];
        if (!card) return;

        const iconRect = icon.getBoundingClientRect();
        const cardRect = card.getBoundingClientRect();

        const clone = icon.cloneNode(true);

        clone.style.position = "fixed";
        clone.style.left = iconRect.left + "px";
        clone.style.top = iconRect.top + "px";
        clone.style.pointerEvents = "none";
        clone.style.zIndex = 9999;
        clone.style.animation = "none";

        document.body.appendChild(clone);

        const targetX = cardRect.left + cardRect.width / 2 - iconRect.width / 2;

        const targetY =
          cardRect.top + cardRect.height / 2 - iconRect.height / 2;

        /* smooth curved arc */

        const midX = (iconRect.left + targetX) / 2;

        const midY = (iconRect.top + targetY) / 2 - 140;

        const tl = gsap.timeline({
          defaults: {
            duration: 0.6,
            ease: "power2.out",
          },

          onLeave: () => {
            icons.forEach((icon) => {
              gsap.killTweensOf(icon);
            });
          },

          onComplete: () => {
            /* card pulse */

            gsap.fromTo(
              card,
              { scale: 1 },
              {
                scale: 1.08,
                duration: 0.25,
                yoyo: true,
                repeat: 1,
              },
            );

            clone.remove();
          },
        });

        /* arc start */

        tl.to(clone, {
          x: midX - iconRect.left,
          y: midY - iconRect.top,
          scale: 1.08,
        });

        /* landing */

        tl.to(clone, {
          x: targetX - iconRect.left,
          y: targetY - iconRect.top,
          scale: 0.85,
          ease: "power3.inOut",
        });
      });
    },
  });
}

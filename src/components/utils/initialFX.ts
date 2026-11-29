import { TextSplitter } from "../../utils/textSplitter";
import gsap from "gsap";
import { lenis } from "../Navbar";

export function initialFX() {
  document.body.style.overflowY = "auto";
  if (lenis) {
    lenis.start();
  }
  const mainEl = document.getElementsByTagName("main")[0];
  if (mainEl) {
    mainEl.classList.add("main-active");
  }

  gsap.to("body", {
    backgroundColor: "#0b080c",
    duration: 0.5,
    delay: 1,
  });

  const selectors = [".landing-info h3", ".landing-intro h2", ".landing-name-first", ".landing-name-last"];
  const elements = selectors.flatMap((selector) => Array.from(document.querySelectorAll(selector)));
  const landingText = new TextSplitter(elements, {
    type: "chars,lines",
    linesClass: "split-line",
  });

  gsap.fromTo(
    landingText.chars,
    { opacity: 0, y: 80, filter: "blur(5px)" },
    {
      opacity: 1,
      duration: 1.2,
      filter: "blur(0px)",
      ease: "power3.inOut",
      y: 0,
      stagger: 0.025,
      delay: 0.3,
    }
  );

  const role1 = new TextSplitter(".landing-role-1", { type: "chars" });
  const role2 = new TextSplitter(".landing-role-2", { type: "chars" });

  gsap.set(role1.chars, { opacity: 0, y: 50 });
  gsap.set(role2.chars, { opacity: 0, y: 50 });

  gsap.to(role1.chars, {
    opacity: 1,
    y: 0,
    duration: 1,
    ease: "power3.out",
    stagger: 0.03,
    delay: 0.5,
  });

  gsap.fromTo(
    [".header", ".icons-section", ".nav-fade"],
    { opacity: 0 },
    {
      opacity: 1,
      duration: 1.2,
      ease: "power1.inOut",
      delay: 0.1,
    }
  );

  LoopRoles(role1, role2);
}

function LoopRoles(role1: TextSplitter, role2: TextSplitter) {
  const tl = gsap.timeline({ repeat: -1 });

  tl.to(role1.chars, {
    opacity: 0,
    y: -40,
    duration: 0.6,
    ease: "power3.in",
    stagger: 0.02,
    delay: 3.5,
  })
    .fromTo(
      role2.chars,
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        ease: "power3.out",
        stagger: 0.02,
      },
      "-=0.1"
    )
    .to(role2.chars, {
      opacity: 0,
      y: -40,
      duration: 0.6,
      ease: "power3.in",
      stagger: 0.02,
      delay: 3.5,
    })
    .fromTo(
      role1.chars,
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        ease: "power3.out",
        stagger: 0.02,
      },
      "-=0.1"
    );
}

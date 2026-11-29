import { PropsWithChildren, useEffect, useState } from "react";
import "./styles/Landing.css";
import { config } from "../config";

const ROLES = [
  { prefix: "Full-Stack", title: "DEVELOPER" },
  { prefix: "Cloud & DevOps", title: "CLOUD DEV" },
  { prefix: "Embedded & Hardware", title: "IOT BUILDER" },
  { prefix: "High-Performance", title: "SYSTEMS DEV" },
  { prefix: "Open Source", title: "CONTRIBUTOR" },
];

const Landing = ({ children }: PropsWithChildren) => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [animating, setAnimating] = useState(false);

  const nameParts = config.developer.fullName.split(" ");
  const firstName = nameParts[0] || config.developer.name;
  const lastName = nameParts.slice(1).join(" ") || "";

  useEffect(() => {
    const interval = setInterval(() => {
      setAnimating(true);
      setTimeout(() => {
        setRoleIndex((prev) => (prev + 1) % ROLES.length);
        setAnimating(false);
      }, 350);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const currentRole = ROLES[roleIndex];

  return (
    <>
      <div className="landing-section" id="landingDiv">
        <div className="landing-container">
          <div className="landing-intro">
            <h2>Hello! I'm</h2>
            <h1>
              <span className="landing-name-first">{firstName.toUpperCase()}</span>
              {lastName && <span className="landing-name-last">{lastName.toUpperCase()}</span>}
            </h1>
          </div>
          <div className="landing-info">
            <h3 className={`landing-prefix ${animating ? "role-fade-out" : "role-fade-in"}`}>
              {currentRole.prefix}
            </h3>
            <div className="landing-role-viewport">
              <h2 className={`landing-role-title ${animating ? "role-slide-out" : "role-slide-in"}`}>
                {currentRole.title}
              </h2>
            </div>
          </div>
        </div>
        {children}
      </div>
    </>
  );
};

export default Landing;

import React from "react";
import "../styles/TechBackground.css";

const techLines = [
  { left: 7, height: 180, opacity: 0.52, delay: -2, duration: 13 },
  { left: 18, height: 260, opacity: 0.44, delay: -9, duration: 16 },
  { left: 29, height: 145, opacity: 0.5, delay: -4, duration: 12 },
  { left: 41, height: 300, opacity: 0.4, delay: -12, duration: 17 },
  { left: 53, height: 210, opacity: 0.48, delay: -3, duration: 14 },
  { left: 64, height: 270, opacity: 0.38, delay: -10, duration: 16 },
  { left: 77, height: 165, opacity: 0.5, delay: -8, duration: 13 },
  { left: 88, height: 240, opacity: 0.42, delay: -15, duration: 18 },
];

export default function TechBackground() {
  return (
    <div className="tech-background" aria-hidden="true">
      {techLines.map((line, index) => (
        <span
          className="tech-background__line"
          key={`tech-line-${index}`}
          style={{
            "--line-left": `${line.left}%`,
            "--line-height": `${line.height}px`,
            "--line-opacity": line.opacity,
            "--line-delay": `${line.delay}s`,
            "--line-duration": `${line.duration}s`,
          }}
        />
      ))}
    </div>
  );
}
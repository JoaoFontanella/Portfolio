import React from "react";
import { motion as Motion } from "framer-motion";

const AnimatedText = ({ text, className = "" }) => {
  return (
    <Motion.span
      className={className}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      viewport={{ once: true, margin: "-100px" }}
      style={{ display: "inline-block", whiteSpace: "pre-wrap" }}
    >
      {text}
    </Motion.span>
  );
};

export default AnimatedText;
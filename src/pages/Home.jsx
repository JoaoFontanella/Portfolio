import React from "react";
import Hero from "../components/Hero";
import Certificados from "../components/Certificados";
import Sobre from "../components/Sobre";
import Skills from "../components/Skills";
import Projetos from "../components/Projetos";
import Contato from "../components/Contato";

export default function Home() {
  return (
    <div className="page page-home">
      <Hero />
      <Certificados />
      <Sobre />
      <Skills />
      <Projetos />
      <Contato />
    </div>
  );
}
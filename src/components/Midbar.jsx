import React from 'react';
import styled from 'styled-components';
import Profil from '../pages/Profil';
import Experience from '../pages/Experience';
import Projects from '../pages/Projects';
import Skills from '../pages/Skills';
import Education from '../pages/Education';
import Contact from '../pages/Contact';
import InfiniteMarquee from './InfiniteMarquee';

const MainContainer = styled.main`
  width: 100%;
  overflow-x: hidden;
  background-color: var(--bg-primary, #080808);
  position: relative;
`;

const Midbar = () => {
  return (
    <MainContainer>
      <Profil />
      <InfiniteMarquee
        items={[
          'REACT.JS & FRONT-END',
          'C# / .NET CLEAN ARCHITECTURE',
          'INTELLIGENCE ARTIFICIELLE & AGENTS',
          'PYTHON & ALGORITHMES',
          'FIGMA UI/UX DESIGN',
          'UPJV AMIENS MASTER 2 INFORMATIQUE',
        ]}
      />
      <Experience />
      <Projects />
      <InfiniteMarquee
        items={[
          'ASSISTANT RAG (IA / RAG)',
          'AGENTFLOW ORCHESTRATION D\'AGENTS',
          'DIGITALISATION DES SOUTENANCES',
          'ILLUMI E-COMMERCE',
          'RUNNIN UNITY 2D',
          'CLEAN ARCHITECTURE',
          'API REST & FULL-STACK',
        ]}
      />
      <Skills />
      <Education />
      <Contact />
    </MainContainer>
  );
};

export default Midbar;
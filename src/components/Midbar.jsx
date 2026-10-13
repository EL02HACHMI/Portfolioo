import React from 'react';
import styled from 'styled-components';
import Profil from '../pages/Profil';
import PortraitShowcase from '../pages/PortraitShowcase';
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

const Midbar = ({ onOpenStudio }) => {
  return (
    <MainContainer>
      <Profil onOpenStudio={onOpenStudio} />
      <InfiniteMarquee
        items={[
          'REACT.JS & FRONT-END',
          'C# / .NET CLEAN ARCHITECTURE',
          'DATA ENGINEERING',
          'PYTHON & ALGORITHMES',
          'FIGMA UI/UX DESIGN',
          'UPJV AMIENS MIAGE',
        ]}
      />
      <PortraitShowcase onOpenStudio={onOpenStudio} />
      <Experience />
      <Projects />
      <InfiniteMarquee
        items={[
          'DIGITALISATION DES SOUTENANCES',
          'ILLUMI E-COMMERCE',
          'RUNNIN UNITY 2D',
          'LEAGUE OF LEGENDS EXPLORER',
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
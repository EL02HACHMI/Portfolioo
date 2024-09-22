import React from 'react'
import styled from 'styled-components';
import Contact from '../pages/Contact'
import Education from '../pages/Education'
import Profil from '../pages/Profil'
import Projects from '../pages/Projects'
import Skills from '../pages/Skills'


// #0A0F27  #001952  #043775  #12769E  #FCF6F3

const Container = styled.div`
  overflow-x: hidden;

  @media (max-width: 390px) {
    font-size: 1.2rem;
  }
`;

const Midbar = () => {

  return (
    <Container>
      <Profil/>
      <Skills/>
      <Education/>
      <Projects/>
      <Contact/>
    </Container>
  )
}

export default Midbar
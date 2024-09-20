import React from 'react'
import styled from 'styled-components';
import Contact from '../pages/Contact'
import Education from '../pages/Education'
import Profil from '../pages/Profil'
import Projects from '../pages/Projects'


// #0A0F27  #001952  #043775  #12769E  #FCF6F3

const Container = styled.div`

`;

const Midbar = () => {

  return (
    <Container>
      <Profil/>
      <Education/>
      <Projects/>
      <Contact/>
    </Container>
  )
}

export default Midbar
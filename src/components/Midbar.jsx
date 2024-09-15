import React ,{ useContext }from 'react'
import styled from 'styled-components';
import Contact from '../pages/Contact'
import Education from '../pages/Education'
import Profil from '../pages/Profil'
import Projects from '../pages/Projects'
import { AppContext } from '../Api/AppContext';


// #0A0F27  #001952  #043775  #12769E  #FCF6F3

const Container = styled.div`
  background-color: #0A0F27;
  color: black;
  height: 100%;
  width: 100%;
  margin: 0;
  padding: 0;
  box-sizing: border-box;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
`;

const Midbar = () => {
  const { selectedSection} = useContext(AppContext);

  console.log(selectedSection)
  return (
    <Container>
      {selectedSection === 'Profil' && <Profil className="profil" />}
      {selectedSection === 'Contact' && <Contact className="contact" />}
      {selectedSection === 'Education' && <Education className="education" />}
      {selectedSection === 'Projects' && <Projects className="projects" />}
    </Container>
  )
}

export default Midbar
import React,{ useContext }from 'react'
import styled from 'styled-components';
import photo from '../images/photo.jpeg'; // Correct import statement
import { AppContext } from '../Api/AppContext';


// #0A0F27  #001952  #043775  #12769E  #FCF6F3

const Container = styled.div`
  position: fixed;
  background-color: #001952 ;
  width: 24%;
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction:column;
  margin: 0;
  padding: 0;
  box-sizing: border-box;
`;

const Icon = styled.img`
  width: 200px; 
  height: 200px;
  border-radius: 50%; 
  object-fit: cover;
`;

const List = styled.div`
  width: 100%;
`;

const Text = styled.p`
  font-family: 'Poppins',sans-serif;
  font-size: 1.2rem;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 10px;
  width: 100%;

  &:hover{
    background-color: #ffffff;
    color: #043775;
    /* border-radius: 15px 0px 15px 0; */
    cursor: pointer;
  }
`;



const Sidebar = () => {

  const { setSelectedSection } = useContext(AppContext);


  return (
    <Container>
      <Icon src={photo} alt="icon" />
      <List>
        <Text onClick={()=>setSelectedSection('Profil')}>Profil</Text>
        <Text onClick={()=>setSelectedSection('Contact')}>Contact</Text>
        <Text onClick={()=>setSelectedSection('Projects')}>Projects</Text>
        <Text onClick={()=>setSelectedSection('Education')}>Education</Text>
      </List>
    </Container>
  )
}

export default Sidebar
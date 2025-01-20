import React from 'react'
import styled from 'styled-components';
import photo from '../images/photo.jpeg'; // Correct import statement
import { FaLinkedin } from "react-icons/fa";
import { SiGmail } from "react-icons/si";
import { FaPhoneSquareAlt } from "react-icons/fa";
import { FaSquareGithub } from "react-icons/fa6";
import CV from "../images/Abdessamade EL HACHMI Cv.pdf"
// #0A0F27  #001952  #043775  #12769E  #FCF6F3

const Container = styled.div`
  position: fixed;
  background-color: #001952 ;
  
  
`;

const Icon = styled.img`
  width: 200px; 
  height: 200px;
  border-radius: 50%; 
  object-fit: cover;
`;

const List = styled.div`

`;

const Link = styled.a`
  
  
`;

const Groupe = styled.div`
 
`;

const Btn = styled.button`
  

`;


const Sidebar = () => {

  


  return (
    <Container>
      <Icon src={photo} alt="icon" />
      <List>
        <Groupe>
        <FaLinkedin  size={25}/>
        <Link href="https://www.linkedin.com/in/abdessamade-el-hachmi/">LinkedIn</Link>
        </Groupe>
        <Groupe>
        <SiGmail  size={25}/>
        <Link>abdessamadeelhachmi@gmail.com</Link>
        </Groupe>
        <Groupe>
        <FaPhoneSquareAlt  size={25}/>
        <Link>+33 766 072 476</Link>
        </Groupe>
        <Groupe >
        <FaSquareGithub size={25}/>
        <Link href="https://github.com/EL02HACHMI">EL02HACHMI</Link>
        </Groupe>
        <Link href={CV}>
        <Btn download>Resume</Btn>
        </Link>
      </List>
    </Container>
  )
}

export default Sidebar
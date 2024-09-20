import React, { useContext } from 'react';
import styled from 'styled-components';
import photo from "../images/photo.jpeg";
import { IoMdSunny } from "react-icons/io";
import { FaLinkedin } from "react-icons/fa";
import { SiGmail } from "react-icons/si";
import { FaPhoneSquareAlt } from "react-icons/fa";
import { FaSquareGithub } from "react-icons/fa6";
import CV from "../images/CV.pdf";
import { MdModeNight } from "react-icons/md";

import { useTheme } from '../common/ThemeContext';
// #0A0F27  #001952  #043775  #12769E  #FCF6F3

const Container = styled.div`
  background-color: ${({ theme }) => (theme === 'light' ? '#FCF6F3' : '#0A0F27')};
  color: ${({ theme }) => (theme === 'light' ? '#0A0F27' : '#FCF6F3')};
  width: 100vw;
  height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  gap: 5px;
`;

const ProfileSection = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
`;

const Groupe = styled.div`
  position: relative;

  .icon {
    position: absolute;
    right: 0;
    cursor: pointer;
  }
`;

const Summary = styled.h3`
  text-align: center;
  padding: 10px;
  letter-spacing: 2px;
  font-size: 20px;
`;

const Text = styled.p`
  text-align: center;
  padding: 10px;
  letter-spacing: 2px;
  width: 50%;
  font-size: 20px;
`;

const Me = styled.h1`
  text-align: center;
  font-family: 'Roboto mono';
  letter-spacing: 2px;
  
`;

const Picture = styled.img`
  width: 200px;
  height: 200px;
  border: none;
  border-radius: 50%;
`;

const List = styled.div`
  display: flex;
  width: 100%;
  align-items: center;
  justify-content: center;
  gap: 20px;
`;

const Link = styled.a`
  text-decoration: none;
  color: ${({ theme }) => (theme === 'light' ? '#0A0F27' : '#FCF6F3')};
  &:hover{
    transform: scale(1.1);
    transition: all .3s ease-in-out;
    }
`;

const Btn = styled.button`
  width: 100px;
  height: 50px;
  font-size: 1.1rem;
  font-family: 'Roboto mono';
  border-radius: 5%;
  border: none;
  margin: 10px 0;
  cursor: pointer;
  background-color: ${({ theme }) => (theme === 'light' ? '#0A0F27' : '#FCF6F3')};
  color: ${({ theme }) => (theme === 'light' ? '#FCF6F3' : '#0A0F27')};
  scale: 1;
  &:hover{
    transform: scale(1.1);
    transition: all .6s ease-in-out;
    background-color:${({ theme }) => (theme === 'light' ? '#FCF6F3' : '#0A0F27')};
    color:${({ theme }) => (theme === 'light' ? '#0A0F27' : '#FCF6F3')}; 
    border-color: ${({ theme }) => (theme === 'light' ? '#0A0F27' : '#FCF6F3')};
    border: 1px solid;
  }
`;

// Example Profile data
const profileData = {
  summary:
    "Passionné par la technologie, je souhaite intégrer une équipe dynamique en tant que développeur web en alternance.",
  skills: [
    'JavaScript',
    'React',
    'Node.js',
    'Python',
    'HTML/CSS',
    'Git/GitHub',
    'RESTful APIs',
    'SQL/NoSQL',
  ],
  languages: [
    { name: 'French', level: 'Native' },
    { name: 'English', level: 'Fluent' },
    { name: 'Arabic', level: 'Fluent' },
  ],
};

const Profil = () => {
  const { theme, toggleTheme } = useTheme();
  const themeIcon = theme === 'light' ? <IoMdSunny size={25}/> : <MdModeNight size={25}/>;

  return (
    <Container theme={theme}>
      <ProfileSection>
        <Groupe>
          <div className='icon' onClick={toggleTheme}>
            {themeIcon}
          </div>
          <Picture src={photo} alt="Abdessamade EL HACHMI picture" />
        </Groupe>
        <Me>ABDESSAMADE EL HACHMI</Me>
        <Summary>Etudiant en Master 1 Informatique</Summary>
        <Text>{profileData.summary}</Text>
      </ProfileSection>

      <List>
        <Link href="https://www.linkedin.com/in/abdessamade-el-hachmi/" theme={theme}>
          <FaLinkedin size={30} />
        </Link>
        <Link href="https://github.com/EL02HACHMI" theme={theme}>
          <FaSquareGithub size={30} />
        </Link>
      </List>
      <Link href={CV}>
        <Btn download theme={theme}>Resume</Btn>
      </Link>
    </Container>
  );
};

export default Profil;

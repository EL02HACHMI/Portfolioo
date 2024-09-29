import React from 'react';
import styled, { keyframes } from 'styled-components';
import photo from "../images/photo.jpeg";
import { IoMdSunny } from "react-icons/io";
import { FaLinkedin } from "react-icons/fa";
import { FaSquareGithub } from "react-icons/fa6";
import CV from "../images/CV.pdf";
import { MdModeNight } from "react-icons/md";
import { useTheme } from '../common/ThemeContext';

// Create the bounce keyframe animation
const bounce = keyframes`
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-10px);
  }
`;

// Apply the animation to the icon when rendering
const BouncingIcon = styled.div`
  display: inline-block;
  animation: ${bounce} 1.5s infinite;  // Animation runs infinitely
  cursor: pointer;
  position: absolute;
  right: 0;
`;

// Rest of your styled-components
const Container = styled.div`
  background-color: ${({ theme }) => (theme === 'light' ? '#FCF6F3' : '#0A0F27')};
  color: ${({ theme }) => (theme === 'light' ? '#0A0F27' : '#FCF6F3')};
  width: 100dvw;
  height: 100dvh;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  gap: 1%;

  @media (min-width: 320px) {
    height: 100%;
    background-color: ${({ theme }) => (theme === 'light' ? '#FCF6F3' : '#0A0F27')};
    color: ${({ theme }) => (theme === 'light' ? '#0A0F27' : '#FCF6F3')};
  }

  @media (max-width: 768px) {
    
    height: 100%;
  }
`;

const ProfileSection = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding-top: 20px;
`;

const Groupe = styled.div`
  position: relative;
`;

const Summary = styled.h3` 
width: 80%;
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
  scale: 0.9;
  &:hover{
    transform: scale(1);
    transition: all .6s ease-in-out;
    background-color:${({ theme }) => (theme === 'light' ? '#FCF6F3' : '#0A0F27')};
    color:${({ theme }) => (theme === 'light' ? '#0A0F27' : '#FCF6F3')}; 
    border-color: ${({ theme }) => (theme === 'light' ? '#0A0F27' : '#FCF6F3')};
    border: 1px solid;
  }
`;

const profileData = {
  summary:"",
    // "Comme un code sans bug n'existe pas, je vois chaque défi technologique comme une opportunité d'apprendre et de progresser.",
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
          
          <BouncingIcon onClick={toggleTheme}>
            {themeIcon}
          </BouncingIcon>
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
      <Link download href={CV}>
        <Btn  theme={theme}>Mon CV</Btn>
      </Link>
    </Container>
  );
};

export default Profil;

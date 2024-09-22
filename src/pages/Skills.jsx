import React from 'react';
import styled, { keyframes } from 'styled-components';
import { useTheme } from '../common/ThemeContext';

// Keyframes for the water filling animation
const fillAnimation = (level) => keyframes`
  0% {
    height: 0%;
  }
  100% {
    height: ${level}%;
  }
`;

// Styled component for the Skills Section
const SkillsSection = styled.div`
  width: 100%;
  
  /* height: 100dvh; */
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 40px 0;
  background-color: ${({ theme }) => (theme === 'light' ? '#FCF6F3' : '#0A0F27')};
  color: ${({ theme }) => (theme === 'light' ? '#0A0F27' : '#FCF6F3')};
`;

const SkillsTitle = styled.h2`
  font-size: 2rem;
  margin-bottom: 20px;
  text-align: center;
`;

// Styled container for skill cards
const SkillsGrid = styled.div`
  display: flex;
  width: 80%;
  flex-wrap: wrap;
  justify-content: center;
  
  gap: 20px;
`;

// Each skill card
const SkillCard = styled.div`
  position: relative;
  background-color: ${({ theme }) => (theme === 'light' ? '#F5F5F5' : '#001F3F')};
  color: ${({ theme }) => (theme === 'light' ? '#0A0F27' : '#FCF6F3')};
  width: 150px;
  height: 150px;
  box-shadow: rgba(0, 0, 0, 0.3) 0px 19px 38px, rgba(0, 0, 0, 0.22) 0px 15px 12px;

  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 10px;
  box-shadow: 0px 4px 6px rgba(0, 0, 0, 0.1);
  font-family: 'Roboto mono';
  font-size: 1.2rem;
  letter-spacing: 1px;
  cursor: pointer;
  overflow: hidden;
`;

// Water fill effect
const WaterFill = styled.div`
  position: absolute;
  bottom: 0;
  width: 100%;
  background-color: ${({ theme }) => (theme === 'light' ? '#00bfff6f' : '#007bff73')};
  animation: ${({ level }) => fillAnimation(level)} 2s ease-in-out forwards;
  height: ${({ level }) => `${level}%`}; // Ensure level is correctly applied
`;

// Languages section at the bottom
const LanguageSection = styled.div`
  margin-top: 40px;
  text-align: center;
  h3{
    margin: 20px 0px;
  }

  
`;

const LanguageList = styled.div`
  display: flex;
  justify-content: center;
  gap: 20px;
  @media (min-width: 320px) {
    flex-direction:column;
  }
  @media (min-width: 768px) {
    flex-direction:row;
  }
`;

const Language = styled.div`
  background-color: ${({ theme }) => (theme === 'light' ? '#F5F5F5' : '#001F3F')};
  padding: 10px 20px;
  border-radius: 10px;
  font-family: 'Roboto mono';
  box-shadow: 0px 4px 6px rgba(0, 0, 0, 0.1);
`;

// Skill and language data from the profileData object
const profileData = {
    summary:
      "Passionné par la technologie, je souhaite intégrer une équipe dynamique en tant que développeur web en alternance.",
    skills: [
      { name: 'HTML', level: 90 },
      { name: 'CSS', level: 85 },
      { name: 'JavaScript', level: 80 },
      { name: 'React Js', level: 75 },
      { name: 'TailwindCSS', level: 70 },
      { name: 'Bootstrap', level: 65 },
      { name: 'PHP', level: 60 },
      { name: 'Symfony', level: 55 },
      { name: 'Laravel', level: 50 },
      { name: 'MySQL', level: 70 },
      { name: 'PostgreSQL', level: 65 },
      { name: 'Photoshop', level: 80 },
      { name: 'Illustrator', level: 75 },
      { name: 'Figma', level: 70 },
      { name: 'Canva', level: 65 },
      { name: 'Git', level: 85 },
      { name: 'GitHub', level: 80 },
      { name: 'UML', level: 60 },
      { name: 'MERISE', level: 55 },
      { name: 'Méthode Agile', level: 75 },
      { name: 'Unity', level: 45 },
      { name: 'C++', level: 60 },
    ],
    languages: [
      { name: 'French', level: 'Native' },
      { name: 'English', level: 'Fluent' },
      { name: 'Arabic', level: 'Fluent' },
    ],
  };
const Skills = () => {
  const { theme } = useTheme();

  return (
    <SkillsSection theme={theme}>
      <SkillsTitle>My Skills</SkillsTitle>
      <SkillsGrid>
        {profileData.skills.map((skill, index) => (
          <SkillCard key={index} theme={theme}>
            {skill.name}
            <WaterFill theme={theme} level={skill.level} />
          </SkillCard>
        ))}
      </SkillsGrid>

      <LanguageSection>
        <h3>Languages</h3>
        <LanguageList>
          {profileData.languages.map((language, index) => (
            <Language key={index} theme={theme}>
              {language.name} 
            </Language>
          ))}
        </LanguageList>
      </LanguageSection>
    </SkillsSection>
  );
};

export default Skills;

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

// Keyframes for the water flow effect
const waterFlow = keyframes`
  0% {
    background-position: 0 0;
  }
  100% {
    background-position: 100% 100%;
  }
`;

// Styled component for the Skills Section
const SkillsSection = styled.div`
  width: 100%;
  height: 100%;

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
  text-transform: capitalize;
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
  background: ${({ theme }) => (theme === 'light' ? '#00bfff6f' : '#007bff73')};
  background-image: linear-gradient(
    45deg,
    ${({ theme }) => (theme === 'light' ? '#00bfff6f' : '#007bff73')} 25%,
    ${({ theme }) => (theme === 'light' ? '#00bfff3f' : '#007bff3f')} 25%,
    ${({ theme }) => (theme === 'light' ? '#00bfff3f' : '#007bff3f')} 50%,
    ${({ theme }) => (theme === 'light' ? '#00bfff6f' : '#007bff73')} 50%,
    ${({ theme }) => (theme === 'light' ? '#00bfff6f' : '#007bff73')} 75%,
    ${({ theme }) => (theme === 'light' ? '#00bfff3f' : '#007bff3f')} 75%,
    ${({ theme }) => (theme === 'light' ? '#00bfff3f' : '#007bff3f')} 100%
  );
  background-size: 50px 50px;
  animation: ${({ level }) => fillAnimation(level)} 2s ease-in-out forwards, ${waterFlow} 5s linear infinite;
  height: ${({ level }) => `${level}%`}; // Ensure level is correctly applied
`;

// Languages section at the bottom
const LanguageSection = styled.div`
  margin-top: 40px;
  text-align: center;
  h3 {
    margin: 20px 0px;
  }
`;

const LanguageList = styled.div`
  display: flex;
  justify-content: center;
  gap: 20px;
  @media (min-width: 320px) {
    flex-direction: column;
  }
  @media (min-width: 768px) {
    flex-direction: row;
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
      "Ce site reflète mon parcours en développement web, où j’ai acquis des compétences solides en conception et en développement de sites web. Grâce à une maîtrise des technologies telles que HTML, CSS, JavaScript, et divers frameworks, je m'efforce de créer des solutions efficaces et esthétiques.",
    skills: [
      { name: 'HTML', level: 90 },
      { name: 'CSS', level: 99 },
      { name: 'JavaScript', level: 80 },
      { name: 'TypeScript', level: 60 },
      { name: 'React Js', level: 75 },
      { name: 'TailwindCSS', level: 70 },
      { name: 'Bootstrap', level: 65 },
      // { name: 'PHP', level: 60 },
      // { name: 'Symfony', level: 55 },
      // { name: 'Laravel', level: 50 },
      { name: 'MySQL', level: 70 },
      // { name: 'PostgreSQL', level: 65 },
      { name: 'Photoshop', level: 80 },
      { name: 'Illustrator', level: 75 },
      { name: 'Adobe Xd', level: 75 },
      { name: 'Figma', level: 70 },
      { name: 'Canva', level: 65 },
      { name: 'Git', level: 85 },
      { name: 'GitHub', level: 80 },
      { name: 'UML', level: 60 },
      { name: 'MERISE', level: 55 },
      // { name: 'Méthode Agile', level: 75 },
      { name: 'Unity', level: 45 },
      // { name: 'C++', level: 60 },
      // { name: 'Java', level: 50 },
      { name: 'Docker', level: 60 },
    ],
    languages: [
      { name: 'Français'},
      { name: 'Anglais'},

    ],
  };
const Skills = () => {
  const { theme } = useTheme();

  return (
    <SkillsSection theme={theme}>
      <SkillsTitle>Compétences techniques</SkillsTitle>
      <SkillsGrid>
        {profileData.skills.map((skill, index) => (
          <SkillCard key={index} theme={theme}>
            {skill.name}
            <WaterFill theme={theme} level={skill.level} />
          </SkillCard>
        ))}
      </SkillsGrid>

      <LanguageSection>
        <h3>Langues</h3>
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

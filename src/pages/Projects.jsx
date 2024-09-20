import React from 'react';
import styled from 'styled-components';
import { useTheme } from '../common/ThemeContext';

// Styled Components
const Container = styled.div`
  height: 100vh;
  padding: 20px;
  background-color: ${({ theme }) => (theme === 'light' ? '#FCF6F3' : '#0A0F27')};
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: 20px;
  color: ${({ theme }) => (theme === 'light' ? '#0A0F27' : '#FCF6F3')};
  flex-direction: column;
  position: relative;


`;

const Titre = styled.h3`
   font-size: 2rem;
  margin: 20px 0;
`;

const Card = styled.div`
  height: 100%;
  background-color: ${({ theme }) => (theme === 'light' ? '#fff' : '#043775')};
  border-radius: 8px;
  padding: 20px;
  width: 280px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s, box-shadow 0.3s;

  &:hover {
    transform: translateY(-10px);
    box-shadow: 0 8px 16px rgba(0, 0, 0, 0.2);
  }
`;

const Title = styled.h3`
  margin: 0;
  margin-bottom: 10px;
  font-size: 20px;
  text-decoration: underline;
`;

const Description = styled.p`
  font-size: 14px;
  margin: 0 0 15px 0;
  color: ${({ theme }) => (theme === 'light' ? '#0A0F27' : '#FCF6F3')};
`;
const Wrapper = styled.div`
 display: flex;
 flex-wrap: wrap;
 gap: 20px;
`;

const Link = styled.a`
  text-decoration: none;
  color: ${({ theme }) => (theme === 'light' ? '#0A0F27' : '#FCF6F3')};
  background-color: ${({ theme }) => (theme === 'light' ? '#FCF6F3' : '#001952')};
  padding: 8px 16px;
  border-radius: 5px;
  transition: background-color 0.3s;

  &:hover {
    background-color: ${({ theme }) => (theme === 'light' ? '#0A0F27' : '#FCF6F3')};
    color: ${({ theme }) => (theme === 'light' ? '#FCF6F3' : '#001952')};
  }
`;

// Project Data
const projectData = [
  {
    title: 'Illumi',
    description: 'Ecommerce Website using React js only frony end',
    githubLink: 'https://github.com/EL02HACHMI/E-commerce-Website',
  },
  {
    title: 'RUNNIN',
    description: '2D Platformer game multiplayer in Unity.',
    githubLink: 'https://github.com/EL02HACHMI/RUNNIN',
  },
  {
    title: 'Favorite champion',
    description: 'It s a Website that I create for fun this webiste have around 120 champion of LOL you can choose your favorite champ in league of legends ',
    githubLink: 'https://github.com/EL02HACHMI/Favorite-Champ',
  }
];

const Projects = () => {
  const { theme } = useTheme();

  return (
    <Container theme={theme}>
      <Titre theme={theme}>My Projects</Titre>

      <Wrapper>
      {projectData.map((project, index) => (
        <Card key={index} theme={theme}>
          <Title>{project.title}</Title>
          <Description theme={theme}>{project.description}</Description>
          <Link href={project.githubLink} target="_blank" rel="noopener noreferrer" theme={theme}>
            View on GitHub
          </Link>
        </Card>
      ))}
      </Wrapper>
    </Container>
  );
};

export default Projects;

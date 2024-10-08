import React from 'react';
import styled from 'styled-components';
import PropTypes from 'prop-types';
import { useTheme } from '../common/ThemeContext';
import lol from '../images/lol.jpg';
import Illumi from '../images/Illumi.jpg';
import RUNNIN from '../images/RUNNIN.jpg';

// Styled Components
const Container = styled.div`
  height: 100dvh;
  background-color: ${({ theme }) => (theme === 'light' ? '#FCF6F3' : '#0A0F27')};
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: 20px;
  color: ${({ theme }) => (theme === 'light' ? '#0A0F27' : '#FCF6F3')};
  flex-direction: column;
  position: relative;
  padding: 20px;
  @media (min-width: 320px) {
    flex-direction: column;
    flex-wrap: nowrap;
    height: 100%;
  }
`;

const Titre = styled.h3`
  font-size: 2rem;
  margin: 20px 0;
  text-align: center;

  @media (max-width: 768px) {
    font-size: 1.5rem;
  }
  @media (max-width: 320px) {
    font-size: 1.2rem;
  }
`;

const Card = styled.div`
  height: 400px;
  width: 100%;
  max-width: 400px;
  border-radius: 8px;
  overflow: hidden;
  position: relative;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s, box-shadow 0.3s;

  &:hover {
    transform: translateY(-10px);
    box-shadow: 0 8px 16px rgba(0, 0, 0, 0.2);
  }

  &:hover .info {
    opacity: 1;
  }

  @media (max-width: 768px) {
    height: 300px;
    max-width: 300px;
  }

  @media (max-width: 320px) {
    height: 25%;
    max-width: 90%;

  }
`;

const Wrapper = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  justify-content: center;
  width: 100%;
  padding: 0 20px;
`;

const Image = styled.img`
  height: 100%;
  width: 100%;
  object-fit: cover;
  transition: opacity 0.3s;
`;

const Info = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  height: 100%;
  width: 100%;
  background-color: rgba(0, 0, 0, 0.7);
  color: #fff;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  opacity: 0;
  transition: opacity 0.3s;
`;

const Title = styled.h3`
  margin: 0;
  margin-bottom: 10px;
  font-size: 20px;

  @media (max-width: 768px) {
    font-size: 18px;
  }

  @media (max-width: 480px) {
    font-size: 16px;
  }
`;

const Description = styled.p`
  width: 80%;
  font-size: 14px;
  margin: 0 0 15px 0;
  text-align: center;

  @media (max-width: 768px) {
    font-size: 12px;
  }

  @media (max-width: 480px) {
    font-size: 10px;
  }
`;

const Link = styled.a`
  text-decoration: none;
  padding: 8px 16px;
  border-radius: 5px;
  transition: background-color 0.3s;
  background-color: ${({ theme }) => (theme === 'light' ? '#0A0F27' : '#FCF6F3')};
  color: ${({ theme }) => (theme === 'light' ? '#FCF6F3' : '#001952')};
  
  &:hover {
    color: ${({ theme }) => (theme === 'light' ? '#0A0F27' : '#FCF6F3')};
    background-color: ${({ theme }) => (theme === 'light' ? '#FCF6F3' : '#001952')};
    box-shadow: rgba(0, 0, 0, 0.12) 0px 1px 3px, rgba(0, 0, 0, 0.24) 0px 1px 2px;
  }

  @media (max-width: 768px) {
    padding: 6px 12px;
  }

  @media (max-width: 480px) {
    padding: 4px 8px;
  }
`;

// Project Data
const projectData = [
  {
    title: 'Illumi',
    description: 'Site e-commerce utilisant React.js, uniquement le front-end.',
    githubLink: 'https://github.com/EL02HACHMI/E-commerce-Website',
    img: Illumi,
  },
  {
    title: 'RUNNIN',
    description: 'Jeu de plateforme 2D multijoueur développé avec Unity.',
    githubLink: 'https://github.com/EL02HACHMI/RUNNIN',
    img: RUNNIN,
  },
  {
    title: 'Champion préféré',
    description: 'Un site web que j\'ai créé pour le plaisir. Ce site présente environ 120 champions de LOL. Vous pouvez choisir votre champion préféré dans League of Legends.',
    githubLink: 'https://github.com/EL02HACHMI/Favorite-Champ',
    img: lol,
  },
  
];

const Projects = () => {
  const { theme } = useTheme();

  return (
    <Container theme={theme}>
      <Titre>Mes Projets</Titre>
      <Wrapper>
        {projectData.map((project, index) => (
          <Card key={index} theme={theme}>
            <Image src={project.img} alt={project.title} />
            <Info className="info">
              <Title>{project.title}</Title>
              <Description>{project.description}</Description>
              <Link href={project.githubLink} target="_blank" rel="noopener noreferrer" theme={theme}>
              Voir sur GitHub
              </Link>
            </Info>
          </Card>
        ))}
      </Wrapper>
    </Container>
  );
};

Projects.propTypes = {
  theme: PropTypes.string,
};

export default Projects;

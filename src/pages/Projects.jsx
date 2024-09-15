import React from 'react';
import styled from 'styled-components';

// Styled Components
const Container = styled.div`
  height: 100%;
  width: 100%;
  padding: 20px;
  background-color: #12769E;
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: 20px;
  color: #FCF6F3;
  flex-direction: column;
  position: relative;
`;

const Titre = styled.h3`
  position: absolute;
  top: 10vh;
  left: 10vw;
  color: #fcf6f3;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
  cursor: pointer; /* Add this for better user feedback */

  &::before {
    content: "";
    background: #001952;
    width: 100px;
    height: 4px;
    position: absolute;
    top: 35px;
    border-radius: 50px;
  }

  /* Initial state for transition */
  transform: translateX(0);
  transition: transform 0.5s ease-in-out; /* Apply transition to the transform property */

  &:hover {
    transform: translateX(10px); /* Move title to the right on hover */
  }
`;
const Card = styled.div`
height: 50%;
  background-color: #043775;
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
  color: #FCF6F3;
`;

const Link = styled.a`
  text-decoration: none;
  color: #FCF6F3;
  background-color: #001952;
  padding: 8px 16px;
  border-radius: 5px;
  transition: background-color 0.3s;

  &:hover {
    background-color: #0A0F27;
  }
`;

// Project Data
const projectData = [
  {
    title: 'Project 1',
    description: 'A brief description of Project 1, detailing its purpose and technologies used.',
    githubLink: 'https://github.com/your-username/project1',
  },
  {
    title: 'Project 2',
    description: 'A brief description of Project 2, detailing its purpose and technologies used.',
    githubLink: 'https://github.com/your-username/project2',
  },
  {
    title: 'Project 3',
    description: 'A brief description of Project 2, detailing its purpose and technologies used.',
    githubLink: 'https://github.com/your-username/project2',
  }
  
];

const Projects = () => {
  return (
    <Container>
      <Titre>My Project</Titre>
      {projectData.map((project, index) => (
        <Card key={index}>
          <Title>{project.title}</Title>
          <Description>{project.description}</Description>
          <Link href={project.githubLink} target="_blank" rel="noopener noreferrer">
            View on GitHub
          </Link>
        </Card>
      ))}
    </Container>
  );
};

export default Projects;

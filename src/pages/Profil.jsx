import React from 'react';
import styled from 'styled-components';

// #0A0F27  #001952  #043775  #12769E  #FCF6F3

const Container = styled.div`
  background-color: #12769E;
  color: #fcf6f3;
 height: 100vh;
 display: flex;
 gap: 10px;
 flex-direction: column;
 justify-content: space-around;
 align-items: center;
 position: relative;
`;

const Title = styled.h2`
  position: relative;
  right: 35%;
  color: #fcf6f3;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer; /* Add this for better user feedback */

  &::before {
    content: "";
    background: #001952;
    width: 100%;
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

const ProfileSection = styled.div`
  position: relative;
  top: -3%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: flex-start;
  height: 100%;
  width: 90%;
  position: relative;
  padding: 10px;
  background-color: #043775;
  border-radius: 10px;
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.2);
`;

const Summary = styled.p`
  line-height: 1.5;
  text-align: justify;
  height:100% ;
`;

const SkillsContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
`;

const Skill = styled.span`
  padding: 5px 10px;
  background-color: #fcf6f3;
  color: #0a0f27;
  border-radius: 5px;
  font-size: 14px;
`;

const Language = styled.div`
  margin: 5px 0;
`;

// Example Profile data
const profileData = {
  summary:
    "Passionate software engineer with expertise in full-stack development, specializing in building scalable and efficient applications. Proficient in JavaScript, React, Node.js, and Python. Highly motivated, quick learner with a commitment to continuous improvement and a love for solving complex problems.",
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
  return (
    <Container>
      <Title>Profile</Title>
      <ProfileSection>
        <h3>Summary</h3>
        <Summary>{profileData.summary}</Summary>
      </ProfileSection>
      <ProfileSection>
        <h3>Skills</h3>
        <SkillsContainer>
          {profileData.skills.map((skill, index) => (
            <Skill key={index}>{skill}</Skill>
          ))}
        </SkillsContainer>
      </ProfileSection>
      <ProfileSection>
        <h3>Languages</h3>
        {profileData.languages.map((lang, index) => (
          <Language key={index}>
            {lang.name} - {lang.level}
          </Language>
        ))}
      </ProfileSection>
    </Container>
  );
};

export default Profil;
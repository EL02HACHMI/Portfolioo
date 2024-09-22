import React, { useState } from 'react';
import styled from 'styled-components';
import { FaArrowAltCircleRight } from "react-icons/fa";
// #0A0F27  #001952  #043775  #12769E #FCF6F3
import { useTheme } from '../common/ThemeContext';

const Container = styled.div`
  background-color: ${({ theme }) => (theme === 'light' ? '#FCF6F3' : '#0A0F27')};
  color: ${({ theme }) => (theme === 'light' ? '#0A0F27' : '#FCF6F3')};
width: 100%;
  height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  gap: 5px;
  font-family: 'Rubik';

  @media (min-width: 320px) {
    font-size: 14px;
    height: 100%;
  }
`;

const Title = styled.h1`
  font-size: 2rem;
  margin: 20px 0;

`;

const Item = styled.div`
  background-color: ${({ theme }) => (theme === 'light' ? '#FCF6F3' : '#0A0F27')};
  color: ${({ theme }) => (theme === 'light' ? '#0A0F27' : '#FCF6F3')};
  padding: 10px;
  margin: 10px 0;
  border-radius: 5px;
  width: 80%;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  align-items: center;
  border-color: ${({ theme }) => (theme === 'light' ? '#0A0F27' : '#FCF6F3')};
    border: 2px solid;
`;

const Degree = styled.div`
  display: flex;
  justify-content: space-between;
  width: 100%; 
  font-weight: 500;
`;

const Titre = styled.h3`
  font-size: 1.2rem;
`;

const Arrow = styled.div`
  font-size: 1.5rem;
`;

const Institution = styled.p`
  font-size: 1.2rem;
`;

const Year = styled.p`
  font-size: 1rem;
`;

const Flag = styled.div`
  margin-top: 10px;
`;



  const educationData = [
    {
      degree: "Master 1, MIAGE",
      institution: "Université de Picardie Jules Verne, Amiens",
      year: "2024-2025",
      flag: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          shapeRendering="geometricPrecision"
          textRendering="geometricPrecision"
          imageRendering="optimizeQuality"
          fillRule="evenodd"
          clipRule="evenodd"
          viewBox="0 0 512 356.18"
          width="20"
          height="15"
        >
          <path
            fill="#E1000F"
            d="M345.04 0h139C499.44.1 512 12.72 512 28.13v299.91c0 15.47-12.65 28.13-28.13 28.14H345.04V0zM15.11 352.95zm-9.54-8.15z"
          />
          <path
            fill="#fff"
            d="M27.96 0h317.08v356.18H27.98C12.57 356.09 0 343.46 0 328.04V28.14C0 12.72 12.56.1 27.96 0z"
          />
          <path
            fill="#273375"
            d="M27.96 0h138.99v356.18H28c-15.42-.08-28-12.71-28-28.14V28.14C0 12.72 12.56.1 27.96 0z"
          />
        </svg>
      ), },
    {
      degree: "Licence 3 Informatique, Parcours MIAGE",
      institution: "Université de Picardie Jules Verne, Amiens",
      year: "2023-2024",
      flag: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          shapeRendering="geometricPrecision"
          textRendering="geometricPrecision"
          imageRendering="optimizeQuality"
          fillRule="evenodd"
          clipRule="evenodd"
          viewBox="0 0 512 356.18"
          width="20"
          height="15"
        >
          <path
            fill="#E1000F"
            d="M345.04 0h139C499.44.1 512 12.72 512 28.13v299.91c0 15.47-12.65 28.13-28.13 28.14H345.04V0zM15.11 352.95zm-9.54-8.15z"
          />
          <path
            fill="#fff"
            d="M27.96 0h317.08v356.18H27.98C12.57 356.09 0 343.46 0 328.04V28.14C0 12.72 12.56.1 27.96 0z"
          />
          <path
            fill="#273375"
            d="M27.96 0h138.99v356.18H28c-15.42-.08-28-12.71-28-28.14V28.14C0 12.72 12.56.1 27.96 0z"
          />
        </svg>
      ),},
    {
      degree: "Licence 3 Informatique, Parcours MIAGE",
      institution: "Faculté des Sciences, Agadir",
      year: "2022-2023",
      flag: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 640 480"
          width="20"
          height="15"
        >
          <path fill="#c1272d" d="M0 0h640v480H0z" />
          <path
            fill="#0f7a41"
            d="M320 191.3l34.3 50.6-20.8-61.2 55.7-39.8-68.8-.6-11-61.7-11 61.6-68.8.7 55.7 39.8-20.8 61.2z"
          />
        </svg>
      ),},
    {
      degree: "Licence Fondamentale en Sciences Mathématiques et Informatique, Option Génie Logiciel",
      institution: "Faculté des Sciences, Agadir",
      year: "2021-2022",
      flag: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 640 480"
          width="20"
          height="15"
        >
          <path fill="#c1272d" d="M0 0h640v480H0z" />
          <path
            fill="#0f7a41"
            d="M320 191.3l34.3 50.6-20.8-61.2 55.7-39.8-68.8-.6-11-61.7-11 61.6-68.8.7 55.7 39.8-20.8 61.2z"
          />
        </svg>
      ),},
    {
      degree: "DUT Informatique",
      institution: "École Supérieure de Technologie, Guelmim",
      year: "2019-2021",
      flag: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 640 480"
          width="20"
          height="15"
        >
          <path fill="#c1272d" d="M0 0h640v480H0z" />
          <path
            fill="#0f7a41"
            d="M320 191.3l34.3 50.6-20.8-61.2 55.7-39.8-68.8-.6-11-61.7-11 61.6-68.8.7 55.7 39.8-20.8 61.2z"
          />
        </svg>
      ),}
  ];

  const Education = () => {
    const { theme } = useTheme();
    const [expanded, setExpanded] = useState(null);
  
    const handleItemClick = (index) => {
      setExpanded(expanded === index ? null : index);
    };
  
    return (
      <Container theme={theme}>
        <Title>Éducation</Title>
        {educationData.map((item, index) => (
          <Item key={index} onClick={() => handleItemClick(index)} theme={theme}>
            <Degree>
              <Titre>{item.degree}</Titre>
              <Arrow>
                <FaArrowAltCircleRight />
              </Arrow>
            </Degree>
            {expanded === index && (
              <>
                <Institution>{item.institution}</Institution>
                <Year>{item.year}</Year>
                <Flag>{item.flag}</Flag>
              </>
            )}
          </Item>
        ))}
      </Container>
    );
  };
  
  export default Education;
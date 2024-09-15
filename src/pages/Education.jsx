import React, { useState } from 'react';
import styled from 'styled-components';
import { FaArrowAltCircleRight } from "react-icons/fa";
// #0A0F27  #001952  #043775  #12769E #FCF6F3

const Container = styled.div`
background-color: #0A0F27;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  margin: 0;
  padding: 0;
  height: 100vh;
  position: relative;
`;

const Title = styled.h2`
  position: relative;
  right:35%;
  text-decoration: underline;
  color: #FCF6F3;
`;

const Item = styled.div`
  width: 90%;
  height: auto;
  display: flex;
  flex-direction: column;
  padding: 10px;
  margin: 10px 0;
  background-color: #12769E;
  color: #FCF6F3;
  position: relative;
  cursor: pointer;
  &:hover {
    background-color: #FCF6F3;
    color: #0A0F27;
  }
`;

const Degree = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
`;

const Titre = styled.h3`
  margin: 0;
`;

const Arrow = styled.div`
  display: none;
  ${Item}:hover & {
    display: block;
  }
  
`;

const Institution = styled.p`
  display: none;
  ${Item}:hover & {
    display: block;
  }
`;

const Year = styled.span`
  display: none;
  ${Item}:hover & {
    display: block;
  }
`;

const Flag = styled.div`
  margin-right: 10px;
`;

const Education = () => {
  const [expanded, setExpanded] = useState(null);

  const handleItemClick = (index) => {
    setExpanded(expanded === index ? null : index);
  };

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
      ),},
    {
      degree: "Baccalauréat en Sciences Physiques",
      institution: "Lycée Hammane El Fatwaki",
      year: "2018-2019",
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
      )
      ,}
  ];

  return (
    <Container>
      <Title>Education</Title>
      {educationData.map((item, index) => (
        <Item key={index} onClick={() => handleItemClick(index)}>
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
            </>
          )}
           <Flag>{item.flag}</Flag>
        </Item>
      ))}
    </Container>
  );
};

export default Education;
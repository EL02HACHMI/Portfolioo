import React, { useState, useEffect, useRef } from 'react';
import styled from 'styled-components';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FiCode, FiServer, FiDatabase, FiPenTool, FiTool, FiCheck, FiHeart } from 'react-icons/fi';
import CardTilt from '../components/CardTilt';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const SkillsSectionWrapper = styled.section`
  position: relative;
  background-color: #080808;
  color: #f5f5f5;
  padding: 120px 24px;
  border-top: 1px solid rgba(255, 255, 255, 0.08);

  @media (max-width: 768px) {
    padding: 80px 16px;
  }
`;

const Inner = styled.div`
  max-width: 1400px;
  margin: 0 auto;
`;

const SectionHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  margin-bottom: 70px;

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: flex-start;
    gap: 16px;
    margin-bottom: 40px;
  }
`;

const SectionTag = styled.div`
  font-family: 'Roboto Mono', monospace;
  font-size: 0.8rem;
  letter-spacing: 2px;
  color: #777;
  text-transform: uppercase;
  margin-bottom: 12px;
`;

const SectionHeading = styled.h2`
  font-family: 'Syne', sans-serif;
  font-size: clamp(2rem, 4vw, 3.5rem);
  font-weight: 700;
  letter-spacing: -0.5px;
  text-transform: uppercase;
  color: #ffffff;
  margin: 0;
`;

const SectionSub = styled.div`
  font-family: 'Roboto Mono', monospace;
  font-size: 0.8rem;
  color: #a3a3a3;
  letter-spacing: 1px;
  text-align: right;

  @media (max-width: 768px) {
    text-align: left;
  }
`;

const CategoriesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 32px;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
    gap: 24px;
  }
`;

const CategoryCard = styled.div`
  background: #0d0d0d;
  border: 1px solid rgba(255, 255, 255, 0.1);
  padding: 32px;
  position: relative;
  transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);

  &:hover {
    border-color: rgba(255, 255, 255, 0.35);
    transform: translateY(-3px);
    background: #111111;
  }

  @media (max-width: 480px) {
    padding: 24px 20px;
  }
`;

const CategoryHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
  padding-bottom: 16px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
`;

const CategoryTitleWrap = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

const CategoryIcon = styled.div`
  color: #ffffff;
  font-size: 1.1rem;
  display: flex;
  align-items: center;
`;

const CategoryNumber = styled.span`
  font-family: 'Roboto Mono', monospace;
  font-size: 0.75rem;
  color: #666;
  letter-spacing: 1.5px;
`;

const CategoryTitle = styled.h3`
  font-family: 'Space Grotesk', sans-serif;
  font-size: 1.15rem;
  font-weight: 600;
  letter-spacing: 0.8px;
  color: #ffffff;
  text-transform: uppercase;
  margin: 0;
`;

const SkillPills = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
`;

const SkillPill = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.1);
  padding: 8px 14px;
  font-family: 'Roboto Mono', monospace;
  font-size: 0.8rem;
  color: #d6d6d6;
  letter-spacing: 0.5px;
  border-radius: 2px;
  transition: all 0.2s ease;

  &::before {
    content: '';
    width: 4px;
    height: 4px;
    background: #ffffff;
    opacity: 0.6;
    border-radius: 50%;
  }

  &:hover {
    background: #ffffff;
    color: #080808;
    border-color: #ffffff;
    transform: translateY(-1px);
    &::before {
      background: #080808;
    }
  }
`;

// Additional sections from CV (Qualités & Centres d'intérêt)
const MetaSkillsContainer = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 32px;
  margin-top: 48px;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }
`;

const MetaBox = styled.div`
  background: #0b0b0b;
  border: 1px solid rgba(255, 255, 255, 0.08);
  padding: 30px;

  @media (max-width: 480px) {
    padding: 20px;
  }
`;

const MetaTitle = styled.h4`
  font-family: 'Space Grotesk', sans-serif;
  font-size: 1.05rem;
  font-weight: 600;
  color: #ffffff;
  margin: 0 0 18px 0;
  letter-spacing: 1px;
  text-transform: uppercase;
  display: flex;
  align-items: center;
  gap: 10px;
`;

const MetaTagsList = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
`;

const MetaTag = styled.span`
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.12);
  padding: 6px 14px;
  font-family: 'Rubik', sans-serif;
  font-size: 0.85rem;
  color: #c4c4c4;
  border-radius: 2px;
  transition: all 0.2s ease;

  &:hover {
    border-color: #ffffff;
    color: #ffffff;
  }
`;

const cvSkillsCategories = [
  {
    number: '01 //',
    title: 'Développement Front-End',
    icon: <FiCode />,
    skills: ['React.js', 'TypeScript', 'HTML5', 'CSS3', 'TailwindCSS', 'Bootstrap v5', 'JavaScript (ES6+)'],
  },
  {
    number: '02 //',
    title: 'Développement Back-End',
    icon: <FiServer />,
    skills: ['Node.js', 'API REST', 'PostgreSQL', 'MySQL', 'C# / .NET', 'Clean Architecture'],
  },
  {
    number: '03 //',
    title: 'IA & Agents',
    icon: <FiDatabase />,
    skills: ['Intégration API LLM (OpenAI, Anthropic)', 'Agents IA', 'RAG & bases vectorielles', 'LangChain / LangGraph', 'Model Context Protocol (MCP)', 'Prompt engineering & évaluation', 'Sécurité & garde-fous des prompts'],
  },
  {
    number: '04 //',
    title: 'UX/UI & Design Graphique',
    icon: <FiPenTool />,
    skills: ['Figma', 'Adobe Photoshop', 'Adobe Illustrator', 'Canva'],
  },
  {
    number: '05 //',
    title: 'Outils & Environnements',
    icon: <FiTool />,
    skills: ['Git', 'GitHub', 'Docker', 'Visual Studio Code'],
  },
  {
    number: '06 //',
    title: 'Méthodes & Analyse',
    icon: <FiCheck />,
    skills: ['Agile / Scrum', 'UML', 'MERISE', 'Clean Architecture', 'Analyse des besoins', 'Tests & Optimisation'],
  },
];

const qualitiesList = [
  'Curieux & apprentissage continu',
  'Rigueur & attention aux détails',
  'Autonomie & initiative',
  'Esprit d’équipe',
  'Communication & relationnel',
  'Analyse & résolution de problèmes',
];

const interestsList = [
  'Développement web & UI design',
  'Intelligence artificielle & Métaheuristiques',
  'Design graphique & UX',
  'Musique',
  'Écriture',
];

const Skills = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.skill-card',
        { opacity: 0, y: 35 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.12,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 75%',
            toggleActions: 'play none none none',
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <SkillsSectionWrapper id="skills" ref={containerRef}>
      <Inner>
        <SectionHeader>
          <div>
            <SectionTag>[ 04 // EXPERTISE TECHNIQUE ]</SectionTag>
            <SectionHeading>COMPÉTENCES & STACK</SectionHeading>
          </div>
          <SectionSub>
            FRONT-END, BACK-END, IA & UI/UX DESIGN
          </SectionSub>
        </SectionHeader>

        <CategoriesGrid>
          {cvSkillsCategories.map((cat, index) => (
            <CardTilt key={index} maxRotation={2}>
              <CategoryCard className="skill-card">
                <CategoryHeader>
                  <CategoryTitleWrap>
                    <CategoryIcon>{cat.icon}</CategoryIcon>
                    <CategoryTitle>{cat.title}</CategoryTitle>
                  </CategoryTitleWrap>
                  <CategoryNumber>{cat.number}</CategoryNumber>
                </CategoryHeader>
                <SkillPills>
                  {cat.skills.map((skill, sIdx) => (
                    <SkillPill key={sIdx}>{skill}</SkillPill>
                  ))}
                </SkillPills>
              </CategoryCard>
            </CardTilt>
          ))}
        </CategoriesGrid>

        <MetaSkillsContainer>
          <MetaBox className="skill-card">
            <MetaTitle>
              <FiCheck />
              <span>Qualités & Savoir-Être</span>
            </MetaTitle>
            <MetaTagsList>
              {qualitiesList.map((q, idx) => (
                <MetaTag key={idx}>{q}</MetaTag>
              ))}
            </MetaTagsList>
          </MetaBox>

          <MetaBox className="skill-card">
            <MetaTitle>
              <FiHeart />
              <span>Centres d'intérêt</span>
            </MetaTitle>
            <MetaTagsList>
              {interestsList.map((it, idx) => (
                <MetaTag key={idx}>{it}</MetaTag>
              ))}
            </MetaTagsList>
          </MetaBox>
        </MetaSkillsContainer>
      </Inner>
    </SkillsSectionWrapper>
  );
};

export default Skills;

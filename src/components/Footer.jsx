import React from 'react';
import styled from 'styled-components';
import { FaLinkedin, FaGithub, FaTwitter } from 'react-icons/fa';

const Container = styled.footer`
  height: 10dvh;
  width: 100%;
  background-color: ${({ theme }) => (theme === 'light' ? '#FCF6F3' : '#0A0F27')};
  color: ${({ theme }) => (theme === 'light' ? '#0A0F27' : '#FCF6F3')};
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 1rem 0;
  font-size: 0.9rem;
`;

const SocialLinks = styled.div`
  display: flex;
  gap: 1rem;
  margin-bottom: 0.5rem;

  a {
    color: inherit;
    font-size: 1.5rem;
    transition: color 0.3s;

    &:hover {
      color: ${({ theme }) => (theme === 'light' ? '#E63946' : '#F1FAEE')};
    }
  }
`;

const Copyright = styled.div`
  font-size: 0.8rem;
`;

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <Container>
      <SocialLinks>
        <a href="https://www.linkedin.com/in/abdessamade-el-hachmi/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
          <FaLinkedin />
        </a>
        <a href="https://github.com/EL02HACHMI" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
          <FaGithub />
        </a>
        <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter">
          <FaTwitter />
        </a>
      </SocialLinks>
      <Copyright>
        © {currentYear} Abdessamade - All rights reserved.
      </Copyright>
    </Container>
  );
};

export default Footer;

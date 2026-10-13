import React from 'react';
import styled from 'styled-components';
import { FaLinkedin, FaGithub, FaTwitter } from 'react-icons/fa';
import { FiArrowUp } from 'react-icons/fi';
import { scrollToSection } from '../utils/scrollManager';

const FooterWrapper = styled.footer`
  background: #050505;
  color: #a3a3a3;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  padding: 60px 24px;
`;

const Inner = styled.div`
  max-width: 1400px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 40px;
`;

const TopRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 24px;
`;

const BrandBlock = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

const BrandTitle = styled.span`
  font-family: 'Space Grotesk', sans-serif;
  font-size: 1.1rem;
  font-weight: 700;
  letter-spacing: 2px;
  color: #ffffff;
  text-transform: uppercase;
`;

const BrandSubtitle = styled.span`
  font-family: 'Roboto Mono', monospace;
  font-size: 0.72rem;
  letter-spacing: 1px;
  color: #666;
  text-transform: uppercase;
`;

const BackToTopButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: transparent;
  border: 1px solid rgba(255, 255, 255, 0.15);
  padding: 10px 18px;
  color: #f5f5f5;
  font-family: 'Roboto Mono', monospace;
  font-size: 0.75rem;
  letter-spacing: 1px;
  text-transform: uppercase;
  cursor: pointer;
  transition: all 0.25s ease;

  &:hover {
    border-color: #ffffff;
    background: #ffffff;
    color: #080808;
  }
`;

const BottomRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 20px;
  padding-top: 30px;
  border-top: 1px solid rgba(255, 255, 255, 0.06);
  font-family: 'Roboto Mono', monospace;
  font-size: 0.75rem;
  color: #666;
`;

const SocialLinks = styled.div`
  display: flex;
  gap: 20px;

  a {
    color: #888;
    font-size: 1.2rem;
    transition: color 0.25s ease, transform 0.25s ease;

    &:hover {
      color: #ffffff;
      transform: translateY(-2px);
    }
  }
`;

const Copyright = styled.div`
  letter-spacing: 0.5px;
`;

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <FooterWrapper>
      <Inner>
        <TopRow>
          <BrandBlock>
            <BrandTitle>ABDESSAMADE EL HACHMI</BrandTitle>
            <BrandSubtitle>Master 2 MIAGE • Concepteur & Développeur Web</BrandSubtitle>
          </BrandBlock>

          <BackToTopButton onClick={() => scrollToSection('#profil')}>
            <span>Retour en haut</span>
            <FiArrowUp size={14} />
          </BackToTopButton>
        </TopRow>

        <BottomRow>
          <Copyright>
            © {currentYear} Abdessamade EL HACHMI. Tous droits réservés.
          </Copyright>

          <SocialLinks>
            <a
              href="https://www.linkedin.com/in/abdessamade-el-hachmi/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <FaLinkedin />
            </a>
            <a
              href="https://github.com/EL02HACHMI"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
            >
              <FaGithub />
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Twitter"
            >
              <FaTwitter />
            </a>
          </SocialLinks>
        </BottomRow>
      </Inner>
    </FooterWrapper>
  );
};

export default Footer;

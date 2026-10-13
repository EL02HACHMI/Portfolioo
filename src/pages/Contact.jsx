import React, { useState, useEffect, useRef } from 'react';
import styled from 'styled-components';
import emailjs from 'emailjs-com';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FiMail, FiPhone, FiMapPin, FiSend, FiCheck, FiAlertCircle } from 'react-icons/fi';
import Me from '../images/Me.png';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const ContactSectionWrapper = styled.section`
  position: relative;
  background-color: #080808;
  color: #f5f5f5;
  padding: 120px 24px 140px;
  border-top: 1px solid rgba(255, 255, 255, 0.08);

  @media (max-width: 768px) {
    padding: 80px 16px 100px;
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

const ContactGrid = styled.div`
  display: grid;
  grid-template-columns: 0.9fr 1.1fr;
  gap: 64px;
  align-items: start;

  @media (max-width: 960px) {
    grid-template-columns: 1fr;
    gap: 48px;
  }
`;

const ContactInfoColumn = styled.div`
  display: flex;
  flex-direction: column;
  gap: 32px;
`;

const DirectCards = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const DirectCard = styled.a`
  display: flex;
  align-items: center;
  gap: 20px;
  padding: 20px 24px;
  background: #0d0d0d;
  border: 1px solid rgba(255, 255, 255, 0.1);
  text-decoration: none;
  color: #ffffff;
  transition: all 0.25s ease;

  &:hover {
    border-color: rgba(255, 255, 255, 0.4);
    background: #141414;
    transform: translateX(4px);
  }
`;

const CardIcon = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.15);
  color: #ffffff;
  font-size: 1.15rem;
  flex-shrink: 0;
`;

const CardDetails = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

const CardLabel = styled.span`
  font-family: 'Roboto Mono', monospace;
  font-size: 0.72rem;
  letter-spacing: 1.5px;
  color: #777;
  text-transform: uppercase;
`;

const CardValue = styled.span`
  font-family: 'Space Grotesk', sans-serif;
  font-size: 1.05rem;
  font-weight: 500;
  color: #f5f5f5;
  word-break: break-all;
`;

const PortraitCard = styled.div`
  display: flex;
  align-items: center;
  gap: 20px;
  padding: 20px;
  background: #0d0d0d;
  border: 1px solid rgba(255, 255, 255, 0.08);

  img {
    width: 72px;
    height: 72px;
    object-fit: cover;
    border-radius: 50%;
    filter: grayscale(100%);
    border: 1px solid rgba(255, 255, 255, 0.2);
  }

  p {
    margin: 0;
    font-family: 'Rubik', sans-serif;
    font-size: 0.9rem;
    color: #999;
    line-height: 1.5;
  }
`;

// Form Column
const FormContainer = styled.div`
  background: #0d0d0d;
  border: 1px solid rgba(255, 255, 255, 0.12);
  padding: 40px;

  @media (max-width: 480px) {
    padding: 24px 16px;
  }
`;

const FormHeader = styled.h3`
  font-family: 'Space Grotesk', sans-serif;
  font-size: 1.4rem;
  font-weight: 600;
  color: #ffffff;
  margin: 0 0 8px 0;
  text-transform: uppercase;
  letter-spacing: 0.5px;
`;

const FormSubtitle = styled.p`
  font-family: 'Rubik', sans-serif;
  font-size: 0.95rem;
  color: #888;
  margin: 0 0 32px 0;
`;

const StyledForm = styled.form`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const Label = styled.label`
  font-family: 'Roboto Mono', monospace;
  font-size: 0.75rem;
  letter-spacing: 1px;
  color: #a3a3a3;
  text-transform: uppercase;
`;

const Input = styled.input`
  padding: 14px 16px;
  background: #050505;
  border: 1px solid rgba(255, 255, 255, 0.15);
  color: #ffffff;
  font-family: 'Rubik', sans-serif;
  font-size: 0.95rem;
  border-radius: 2px;
  outline: none;
  transition: border-color 0.25s ease, background 0.25s ease;

  &:focus {
    border-color: #ffffff;
    background: #0c0c0c;
  }

  &::placeholder {
    color: #555555;
  }
`;

const TextArea = styled.textarea`
  padding: 14px 16px;
  background: #050505;
  border: 1px solid rgba(255, 255, 255, 0.15);
  color: #ffffff;
  font-family: 'Rubik', sans-serif;
  font-size: 0.95rem;
  border-radius: 2px;
  outline: none;
  resize: vertical;
  min-height: 130px;
  transition: border-color 0.25s ease, background 0.25s ease;

  &:focus {
    border-color: #ffffff;
    background: #0c0c0c;
  }

  &::placeholder {
    color: #555555;
  }
`;

const SubmitButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  padding: 16px 32px;
  background: #ffffff;
  color: #080808;
  border: 1px solid #ffffff;
  font-family: 'Roboto Mono', monospace;
  font-size: 0.85rem;
  font-weight: 600;
  letter-spacing: 1.5px;
  text-transform: uppercase;
  cursor: pointer;
  margin-top: 10px;
  transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);

  &:hover:not(:disabled) {
    background: transparent;
    color: #ffffff;
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

const StatusMessage = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 14px 18px;
  margin-top: 20px;
  font-family: 'Roboto Mono', monospace;
  font-size: 0.85rem;
  border-radius: 2px;
  background: ${({ success }) => (success ? 'rgba(255, 255, 255, 0.08)' : 'rgba(255, 80, 80, 0.1)')};
  border: 1px solid ${({ success }) => (success ? 'rgba(255, 255, 255, 0.3)' : 'rgba(255, 80, 80, 0.4)')};
  color: ${({ success }) => (success ? '#ffffff' : '#ff9999')};
`;

const Contact = () => {
  const containerRef = useRef(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({ type: '', message: '' });

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.contact-fade',
        { opacity: 0, y: 35 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.15,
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

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: '', message: '' });

    emailjs
      .send(
        'service_pzkz5vr',
        'template_5fvrb7o',
        formData,
        'w2Uw2DiHJokEK88si'
      )
      .then(() => {
        setLoading(false);
        setStatus({
          type: 'success',
          message: 'Votre message a été transmis avec succès. Je vous répondrai rapidement.',
        });
        setFormData({ name: '', email: '', subject: '', message: '' });
      })
      .catch((error) => {
        console.error('EmailJS Error:', error);
        setLoading(false);
        setStatus({
          type: 'error',
          message: 'Une erreur est survenue lors de l’envoi. Veuillez utiliser directement abdessamadeelhachmi@gmail.com.',
        });
      });
  };

  return (
    <ContactSectionWrapper id="contact" ref={containerRef}>
      <Inner>
        <SectionHeader>
          <div>
            <SectionTag>[ 05 // CONNECT ]</SectionTag>
            <SectionHeading>INITIALISER UN ÉCHANGE</SectionHeading>
          </div>
          <SectionSub>
            AMIENS / PARIS • RÉPONSE RAPIDE
          </SectionSub>
        </SectionHeader>

        <ContactGrid>
          <ContactInfoColumn className="contact-fade">
            <DirectCards>
              <DirectCard href="mailto:abdeelhachmi0@gmail.com">
                <CardIcon>
                  <FiMail />
                </CardIcon>
                <CardDetails>
                  <CardLabel>Courriel direct (CV)</CardLabel>
                  <CardValue>abdeelhachmi0@gmail.com</CardValue>
                </CardDetails>
              </DirectCard>

              <DirectCard href="tel:+33766072476">
                <CardIcon>
                  <FiPhone />
                </CardIcon>
                <CardDetails>
                  <CardLabel>Téléphone mobile</CardLabel>
                  <CardValue>+33 766 072 476</CardValue>
                </CardDetails>
              </DirectCard>

              <DirectCard as="div" style={{ cursor: 'default' }}>
                <CardIcon>
                  <FiMapPin />
                </CardIcon>
                <CardDetails>
                  <CardLabel>Localisation</CardLabel>
                  <CardValue>Amiens & Région Parisienne, France</CardValue>
                </CardDetails>
              </DirectCard>
            </DirectCards>

              <PortraitCard>
                <img
                  src="/images/profile/4.png"
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = Me;
                  }}
                  alt="Abdessamade avatar"
                />
                <p>
                "Actuellement en quête de nouveaux défis professionnels. Disponible pour échanger sur vos projets ou une collaboration en entreprise."
              </p>
            </PortraitCard>
          </ContactInfoColumn>

          <FormContainer className="contact-fade">
            <FormHeader>Formulaire de contact</FormHeader>
            <FormSubtitle>
              Remplissez les informations ci-dessous pour m'envoyer un message instantané.
            </FormSubtitle>

            <StyledForm onSubmit={handleSubmit}>
              <FormGroup>
                <Label htmlFor="name">Nom & Prénom</Label>
                <Input
                  id="name"
                  type="text"
                  name="name"
                  placeholder="Ex: Jean Dupont"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </FormGroup>

              <FormGroup>
                <Label htmlFor="email">Adresse électronique</Label>
                <Input
                  id="email"
                  type="email"
                  name="email"
                  placeholder="Ex: contact@entreprise.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </FormGroup>

              <FormGroup>
                <Label htmlFor="subject">Objet de la prise de contact</Label>
                <Input
                  id="subject"
                  type="text"
                  name="subject"
                  placeholder="Ex: Opportunité d'alternance / Proposition de mission"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                />
              </FormGroup>

              <FormGroup>
                <Label htmlFor="message">Votre message</Label>
                <TextArea
                  id="message"
                  name="message"
                  rows={5}
                  placeholder="Décrivez votre projet, vos attentes ou votre opportunité..."
                  value={formData.message}
                  onChange={handleChange}
                  required
                />
              </FormGroup>

              <SubmitButton type="submit" disabled={loading}>
                {loading ? (
                  <span>Transmission en cours...</span>
                ) : (
                  <>
                    <FiSend size={15} />
                    <span>Envoyer le message</span>
                  </>
                )}
              </SubmitButton>
            </StyledForm>

            {status.message && (
              <StatusMessage success={status.type === 'success'}>
                {status.type === 'success' ? <FiCheck size={18} /> : <FiAlertCircle size={18} />}
                <span>{status.message}</span>
              </StatusMessage>
            )}
          </FormContainer>
        </ContactGrid>
      </Inner>
    </ContactSectionWrapper>
  );
};

export default Contact;

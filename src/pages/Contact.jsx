import React, { useState } from 'react';
import styled from 'styled-components';
import emailjs from 'emailjs-com'; // Ensure to install EmailJS with `npm install emailjs-com`
import { useTheme } from '../common/ThemeContext';
import contact1 from '../images/contact1.jpg';

// Styled Components
const Container = styled.div`
position: relative;
  height: 100dvh;
  padding: 20px;
  width: 100%;
  background-color: ${({ theme }) => (theme === 'light' ? '#FCF6F3' : '#0A0F27')};
  color: ${({ theme }) => (theme === 'light' ? '#0A0F27' : '#FCF6F3')};
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: row;

  @media (max-width: 768px) {
    flex-direction: column;
    padding: 10px;
  }
`;

const Wrapper = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: row;
  width: 100%;

  @media (max-width: 768px) {
    flex-direction: column;
  }
`;

const ImageWrapper = styled.div`
  flex: 1;
  display: flex;
  justify-content: center;
  align-items: center;

  @media (max-width: 768px) {
    display: none;
  }
`;

const Image = styled.img`
  max-width: 50%;
  height: auto;
  border-radius: 10px;
`;

const FormWrapper = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
`;

const Titre = styled.h3`
  font-size: 2rem;
  margin: 20px 0;
  position: absolute;
  top: 5dvh;

  @media (max-width: 768px) {
    font-size: 1.5rem;
    top: 2dvh;
  }
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  width: 80%;
  max-width: 500px;
  gap: 15px;

  @media (max-width: 768px) {
    width: 100%;
  }
`;

const Input = styled.input`
  padding: 10px;
  border: 1px solid #0a0f279e;
  border-radius: 5px;
  font-size: 16px;
  background-color: ${({ theme }) => (theme === 'light' ? '#FCF6F3' : '#FCF6F3')};
  color: ${({ theme }) => (theme === 'light' ? '#0A0F27' : '#FCF6F3')};

  @media (max-width: 768px) {
    font-size: 14px;
  }
`;

const TextArea = styled.textarea`
  padding: 10px;
  border: 1px solid #0a0f279e;
  border-radius: 5px;
  font-size: 16px;
  resize: none;
  background-color: ${({ theme }) => (theme === 'light' ? '#FCF6F3' : '#FCF6F3')};
  color: ${({ theme }) => (theme === 'light' ? '#0A0F27' : '#FCF6F3')};

  @media (max-width: 768px) {
    font-size: 14px;
  }
`;

const Button = styled.button`
  padding: 10px;
  background-color: ${({ theme }) => (theme === 'light' ? '#001952' : '#043775')};
  color: ${({ theme }) => (theme === 'light' ? '#FCF6F3' : '#FCF6F3')};
  border: none;
  border-radius: 5px;
  font-size: 16px;
  cursor: pointer;
  transition: background-color 0.3s;
  
  &:hover {
    background-color: ${({ theme }) => (theme === 'light' ? '#001952' : '#043775')};
    color: ${({ theme }) => (theme === 'light' ? '#FCF6F3' : '#FCF6F3')};
  }

  @media (max-width: 768px) {
    font-size: 14px;
  }
`;

const Contact = () => {
  const { theme } = useTheme();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [formStatus, setFormStatus] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    emailjs.send(
      'service_pzkz5vr',   
      'template_5fvrb7o',  
      formData,
      'w2Uw2DiHJokEK88si'  
    )
      .then((response) => {
        console.log('SUCCESS!', response.status, response.text);
        setFormStatus('Le message a été envoyé avec succès');
        setFormData({ name: '', email: '', subject: '', message: '' });
      })
      .catch((error) => {
        console.error('FAILED...', error);
        setFormStatus('Échec de l\'envoi du message. Veuillez réessayer.');
      });
  };

  return (
    <Container theme={theme}>
      <Titre theme={theme}>Contacte</Titre>
      <Wrapper>

      <ImageWrapper>
        <Image src={contact1} alt="Contact" />
      </ImageWrapper>
      <FormWrapper>
        <Form onSubmit={handleSubmit}>
          <Input
            type="text"
            name="name"
            placeholder="Nom et Prénom"
            value={formData.name}
            onChange={handleChange}
            required
            theme={theme}
          />
          <Input
            type="email"
            name="email"
            placeholder="Adresse Email"
            value={formData.email}
            onChange={handleChange}
            required
            theme={theme}
          />
          <Input
            type="text"
            name="subject"
            placeholder="Objet"
            value={formData.subject}
            onChange={handleChange}
            required
            theme={theme}
          />
          <TextArea
            name="message"
            rows="5"
            placeholder="Votre Message"
            value={formData.message}
            onChange={handleChange}
            required
            theme={theme}
          />
          <Button type="submit" theme={theme}>Envoyer</Button>
        </Form>
        {formStatus && <p>{formStatus}</p>}
      </FormWrapper>
      </Wrapper>

    </Container>
  );
};

export default Contact;

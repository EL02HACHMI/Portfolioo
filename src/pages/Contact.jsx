import React, { useState } from 'react';
import styled from 'styled-components';
import emailjs from 'emailjs-com'; // Ensure to install EmailJS with `npm install emailjs-com`
import { useTheme } from '../common/ThemeContext';
import contact1 from '../images/contact1.jpg';

// Styled Components
const Container = styled.div`
  height: 100vh;
  padding: 20px;
  background-color: ${({ theme }) => (theme === 'light' ? '#FCF6F3' : '#0A0F27')};
  display: flex;
  justify-content: center;
  align-items: center;
  color: ${({ theme }) => (theme === 'light' ? '#0A0F27' : '#FCF6F3')};
  flex-direction: row;
`;

const ImageWrapper = styled.div`
  flex: 1;
  display: flex;
  justify-content: center;
  align-items: center;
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
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  width: 80%;
  max-width: 500px;
  gap: 15px;
`;

const Input = styled.input`
  padding: 10px;
  border: 1px solid #0a0f279e;
  border-radius: 5px;
  font-size: 16px;
  background-color: ${({ theme }) => (theme === 'light' ? '#FCF6F3' : '#FCF6F3')};
  color: ${({ theme }) => (theme === 'light' ? '#0A0F27' : '#FCF6F3')};
`;

const TextArea = styled.textarea`
  padding: 10px;
  border: 1px solid #0a0f279e;
  border-radius: 5px;
  font-size: 16px;
  resize: none;
  background-color: ${({ theme }) => (theme === 'light' ? '#FCF6F3' : '#FCF6F3')};
  color: ${({ theme }) => (theme === 'light' ? '#0A0F27' : '#FCF6F3')};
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
      'service_pzkz5vr',   // Replace with your actual Service ID from EmailJS
      'template_5fvrb7o',  // Replace with your actual Template ID from EmailJS
      formData,
      'w2Uw2DiHJokEK88si'  // Replace with your actual User ID from EmailJS
    )
      .then((response) => {
        console.log('SUCCESS!', response.status, response.text);
        setFormStatus('Message sent successfully!');
        setFormData({ name: '', email: '', subject: '', message: '' });
      })
      .catch((error) => {
        console.error('FAILED...', error);
        setFormStatus('Failed to send the message. Please try again.');
      });
  };

  return (
    <Container theme={theme}>
      <ImageWrapper>
        <Image src={contact1} alt="Contact" />
      </ImageWrapper>
      <FormWrapper>
        <Titre theme={theme}>Contact</Titre>
        <Form onSubmit={handleSubmit}>
          <Input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            required
            theme={theme}
          />
          <Input
            type="email"
            name="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={handleChange}
            required
            theme={theme}
          />
          <Input
            type="text"
            name="subject"
            placeholder="Subject"
            value={formData.subject}
            onChange={handleChange}
            required
            theme={theme}
          />
          <TextArea
            name="message"
            rows="5"
            placeholder="Your Message"
            value={formData.message}
            onChange={handleChange}
            required
            theme={theme}
          />
          <Button type="submit" theme={theme}>Send</Button>
        </Form>
        {formStatus && <p>{formStatus}</p>}
      </FormWrapper>
    </Container>
  );
};

export default Contact;

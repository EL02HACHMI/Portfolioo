import React, { useState } from 'react';
import styled from 'styled-components';
import emailjs from 'emailjs-com'; // Ensure to install EmailJS with `npm install emailjs-com`

// Styled Components
const Container = styled.div`
  height: 100%;
  width: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: 20px;
  background-color: #12769E;
  color: #FCF6F3;
`;

const Title = styled.h2`
  text-decoration: underline;
  margin-bottom: 20px;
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
  border: none;
  border-radius: 5px;
  font-size: 16px;
`;

const TextArea = styled.textarea`
  padding: 10px;
  border: none;
  border-radius: 5px;
  font-size: 16px;
  resize: none;
`;

const Button = styled.button`
  padding: 10px;
  background-color: #043775;
  color: #FCF6F3;
  border: none;
  border-radius: 5px;
  font-size: 16px;
  cursor: pointer;
  transition: background-color 0.3s;
  
  &:hover {
    background-color: #001952;
  }
`;

const Contact = () => {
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
      'w2Uw2DiHJokEK88si'       // Replace with your actual User ID from EmailJS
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
    <Container>
      <Title>Contact</Title>
      <Form onSubmit={handleSubmit}>
        <Input
          type="text"
          name="name"
          placeholder="Your Name"
          value={formData.name}
          onChange={handleChange}
          required
        />
        <Input
          type="email"
          name="email"
          placeholder="Your Email"
          value={formData.email}
          onChange={handleChange}
          required
        />
        <Input
          type="text"
          name="subject"
          placeholder="Subject"
          value={formData.subject}
          onChange={handleChange}
          required
        />
        <TextArea
          name="message"
          rows="5"
          placeholder="Your Message"
          value={formData.message}
          onChange={handleChange}
          required
        />
        <Button type="submit">Send Message</Button>
      </Form>
      {formStatus && <p>{formStatus}</p>}
    </Container>
  );
};

export default Contact;

import React from 'react';
import { useNavigate } from 'react-router-dom';
import styled, { keyframes } from 'styled-components';

const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(-20px); }
  to { opacity: 1; transform: translateY(0); }
`;

const float = keyframes`
  0% { transform: translateY(0px); }
  50% { transform: translateY(-10px); }
  100% { transform: translateY(0px); }
`;

const glow = keyframes`
  0% { box-shadow: 0 0 5px #ff9900; }
  50% { box-shadow: 0 0 20px #ff9900; }
  100% { box-shadow: 0 0 5px #ff9900; }
`;

const Container = styled.div`
  min-height: 100vh;
  background: linear-gradient(135deg, #000000 0%, #111111 100%);
  color: ${({ theme }) => theme.colors.primary};
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 20px;
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: radial-gradient(circle at center, rgba(255, 153, 0, 0.1) 0%, transparent 70%);
    pointer-events: none;
  }
`;

const Content = styled.div`
  text-align: center;
  animation: ${fadeIn} 1s ease-out;
  z-index: 1;
`;

const Logo = styled.div`
  font-size: 4rem;
  margin-bottom: 20px;
  animation: ${float} 3s ease-in-out infinite;
`;

const Heading = styled.h1`
  font-size: 3.5rem;
  margin-bottom: 1rem;
  background: linear-gradient(45deg, #ff9900, #ff6600);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  text-shadow: 0 0 10px rgba(255, 153, 0, 0.3);
`;

const Tagline = styled.p`
  font-size: 1.4rem;
  margin-bottom: 3rem;
  color: ${({ theme }) => theme.colors.secondary};
  text-shadow: 0 0 10px rgba(255, 165, 0, 0.3);
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: 30px;
  margin-top: 20px;
`;

const RoleButton = styled.button`
  padding: 15px 40px;
  background: ${({ theme }) => theme.colors.primary};
  color: #000;
  font-weight: bold;
  font-size: 1.1rem;
  border: none;
  border-radius: 50px;
  cursor: pointer;
  transition: all 0.3s ease;
  animation: ${glow} 2s infinite;

  &:hover {
    background: ${({ theme }) => theme.colors.hover};
    transform: scale(1.05);
    animation: none;
  }

  &:active {
    transform: scale(0.95);
  }
`;

const Features = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 30px;
  margin-top: 50px;
  max-width: 1200px;
  width: 100%;
`;

const Feature = styled.div`
  background: rgba(255, 153, 0, 0.1);
  padding: 20px;
  border-radius: 15px;
  text-align: center;
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-5px);
    background: rgba(255, 153, 0, 0.15);
  }
`;

const FeatureIcon = styled.div`
  font-size: 2rem;
  margin-bottom: 15px;
`;

const FeatureTitle = styled.h3`
  color: ${({ theme }) => theme.colors.primary};
  margin-bottom: 10px;
`;

const FeatureText = styled.p`
  color: ${({ theme }) => theme.colors.text};
  font-size: 0.9rem;
`;

export default function Home() {
  const navigate = useNavigate();

  return (
    <Container>
      <Content>
        <Logo>🛍️</Logo>
        <Heading>Welcome to Hammad Ecommerce Store</Heading>
        <Tagline>Where Style Meets Technology</Tagline>
        <ButtonGroup>
          <RoleButton onClick={() => navigate('/customer')}>Start Shopping</RoleButton>
          <RoleButton onClick={() => navigate('/admin')}>Admin Panel</RoleButton>
        </ButtonGroup>

        <Features>
          <Feature>
            <FeatureIcon>🚀</FeatureIcon>
            <FeatureTitle>Fast Delivery</FeatureTitle>
            <FeatureText>Get your products delivered quickly and safely</FeatureText>
          </Feature>
          <Feature>
            <FeatureIcon>💎</FeatureIcon>
            <FeatureTitle>Quality Products</FeatureTitle>
            <FeatureText>Curated selection of premium products</FeatureText>
          </Feature>
          <Feature>
            <FeatureIcon>🛡️</FeatureIcon>
            <FeatureTitle>Secure Shopping</FeatureTitle>
            <FeatureText>Safe and secure payment processing</FeatureText>
          </Feature>
        </Features>
      </Content>
    </Container>
  );
}

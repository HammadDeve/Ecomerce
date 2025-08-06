import React from 'react';
import styled, { keyframes } from 'styled-components';

const slideIn = keyframes`
  from {
    transform: translateY(-100%);
    opacity: 0;
  }
  to {
    transform: translateY(0);
    opacity: 1;
  }
`;

const slideOut = keyframes`
  from {
    transform: translateY(0);
    opacity: 1;
  }
  to {
    transform: translateY(-100%);
    opacity: 0;
  }
`;

const AlertContainer = styled.div`
  position: fixed;
  top: 20px;
  right: 20px;
  z-index: 9999;
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

const AlertBox = styled.div`
  background: ${({ type }) => {
    switch (type) {
      case 'success':
        return 'rgba(76, 175, 80, 0.9)';
      case 'error':
        return 'rgba(244, 67, 54, 0.9)';
      case 'warning':
        return 'rgba(255, 152, 0, 0.9)';
      default:
        return 'rgba(33, 150, 243, 0.9)';
    }
  }};
  color: white;
  padding: 15px 25px;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 300px;
  animation: ${slideIn} 0.3s ease-out forwards;
  backdrop-filter: blur(5px);

  &.closing {
    animation: ${slideOut} 0.3s ease-out forwards;
  }
`;

const Icon = styled.span`
  font-size: 1.5rem;
`;

const Message = styled.div`
  flex: 1;
`;

const Title = styled.h4`
  margin: 0;
  font-size: 1rem;
  font-weight: 600;
`;

const Description = styled.p`
  margin: 5px 0 0;
  font-size: 0.9rem;
  opacity: 0.9;
`;

const CloseButton = styled.button`
  background: none;
  border: none;
  color: white;
  cursor: pointer;
  padding: 5px;
  font-size: 1.2rem;
  opacity: 0.7;
  transition: opacity 0.2s;

  &:hover {
    opacity: 1;
  }
`;

export default function Alert({ alerts, onClose }) {
  return (
    <AlertContainer>
      {alerts.map((alert) => (
        <AlertBox
          key={alert.id}
          type={alert.type}
          className={alert.closing ? 'closing' : ''}
        >
          <Icon>
            {alert.type === 'success' && '✅'}
            {alert.type === 'error' && '❌'}
            {alert.type === 'warning' && '⚠️'}
            {alert.type === 'info' && 'ℹ️'}
          </Icon>
          <Message>
            <Title>{alert.title}</Title>
            {alert.description && <Description>{alert.description}</Description>}
          </Message>
          <CloseButton onClick={() => onClose(alert.id)}>×</CloseButton>
        </AlertBox>
      ))}
    </AlertContainer>
  );
} 
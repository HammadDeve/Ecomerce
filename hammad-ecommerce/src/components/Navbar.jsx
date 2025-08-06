import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import { useNavigate, useLocation } from 'react-router-dom';

const Nav = styled.nav`
  background: linear-gradient(90deg, #000000 0%, #111111 100%);
  color: ${({ theme }) => theme.colors.primary};
  padding: 16px 30px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-shadow: 0 2px 10px rgba(255, 153, 0, 0.1);
  position: sticky;
  top: 0;
  z-index: 1000;
`;

const Title = styled.h2`
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 10px;
  transition: all 0.3s ease;

  &:hover {
    color: ${({ theme }) => theme.colors.secondary};
    transform: scale(1.05);
  }
`;

const CartIcon = styled.div`
  cursor: pointer;
  position: relative;
  font-weight: bold;
  padding: 8px 16px;
  border-radius: 50px;
  background: rgba(255, 153, 0, 0.1);
  transition: all 0.3s ease;

  &:hover {
    background: rgba(255, 153, 0, 0.2);
    transform: scale(1.05);
  }
`;

const Count = styled.span`
  position: absolute;
  top: -8px;
  right: -10px;
  background: ${({ theme }) => theme.colors.accent};
  color: white;
  font-size: 12px;
  padding: 2px 6px;
  border-radius: 50%;
  box-shadow: 0 0 10px rgba(255, 102, 0, 0.3);
  min-width: 20px;
  text-align: center;
`;

export default function Navbar() {
  const [count, setCount] = useState(0);
  const navigate = useNavigate();
  const location = useLocation();

  const updateCartCount = () => {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const totalItems = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);
    setCount(totalItems);
  };

  useEffect(() => {
    updateCartCount();
    
    // Add event listener for storage changes
    window.addEventListener('storage', updateCartCount);
    // Add custom event listener for cart updates
    window.addEventListener('cartUpdated', updateCartCount);

    return () => {
      window.removeEventListener('storage', updateCartCount);
      window.removeEventListener('cartUpdated', updateCartCount);
    };
  }, []);


  useEffect(() => {
    updateCartCount();
  }, [location]);

  return (
    <Nav>
      <Title onClick={() => navigate('/')}>
        🛍️ Hammad Store
      </Title>
      <CartIcon onClick={() => navigate('/cart')}>
        🛒 Cart
        {count > 0 && <Count>{count}</Count>}
      </CartIcon>
    </Nav>
  );
}

import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { useNavigate } from 'react-router-dom';
import { Button, Container, Typography, Box, Card, CardContent, IconButton } from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import PaymentIcon from '@mui/icons-material/Payment';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { theme } from '../theme';

const CartContainer = styled.div`
  background: #000;
  color: #ff9900;
  min-height: 100vh;
  padding: 2rem;
`;

const EmptyCart = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 60vh;
  gap: 1rem;
`;

const CartGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 1.5rem;
  margin: 2rem 0;
`;

const CartItem = styled(Card)`
  background: #111 !important;
  color: #ff9900 !important;
  transition: transform 0.2s;

  &:hover {
    transform: translateY(-5px);
  }
`;

const ItemDetails = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem;
`;

const ItemImage = styled.img`
  width: 80px;
  height: 80px;
  object-fit: cover;
  border-radius: 8px;
`;

const ItemInfo = styled.div`
  flex: 1;
`;

const CartSummary = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 2rem;
  padding: 1.5rem;
  background: #111;
  border-radius: 12px;
`;

export default function Cart() {
  const [cartItems, setCartItems] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const items = JSON.parse(localStorage.getItem('cart') || '[]');
    setCartItems(items);
  }, []);

  const removeFromCart = (productId) => {
    setCartItems(prevItems => {
      const newItems = prevItems.filter(item => item.ProductID !== productId);
      localStorage.setItem('cart', JSON.stringify(newItems));
      window.dispatchEvent(new Event('cartUpdated'));
      return newItems;
    });
  };

  const calculateTotal = () => {
    return cartItems.reduce((total, item) => total + (item.Price * item.quantity), 0);
  };

  if (cartItems.length === 0) {
    return (
      <CartContainer>
        <EmptyCart>
          <ShoppingCartIcon style={{ fontSize: 64, color: '#ff9900' }} />
          <Typography variant="h5" style={{ color: '#ff9900' }}>
            Your cart is empty
          </Typography>
          <Button
            variant="outlined"
            startIcon={<ArrowBackIcon />}
            onClick={() => navigate('/customer')}
            sx={{
              color: '#ff9900',
              borderColor: '#ff9900',
              '&:hover': {
                borderColor: '#ff9900',
                backgroundColor: 'rgba(255, 153, 0, 0.1)',
              },
            }}
          >
            Continue Shopping
          </Button>
        </EmptyCart>
      </CartContainer>
    );
  }

  return (
    <CartContainer>
      <Container maxWidth="lg">
        <Typography variant="h4" gutterBottom style={{ color: '#ff9900' }}>
          Shopping Cart
        </Typography>
        
        <CartGrid>
          {cartItems.map((item) => (
            <CartItem key={item.ProductID}>
              <ItemDetails>
                <ItemImage src={item.ImageURL} alt={item.Name} />
                <ItemInfo>
                  <Typography variant="h6" style={{ color: '#ff9900' }}>
                    {item.Name}
                  </Typography>
                  <Typography variant="body2" style={{ color: '#ffa500' }}>
                    ${item.Price}
                  </Typography>
                  <Typography variant="body2" style={{ color: '#fff' }}>
                    Quantity: {item.quantity}
                  </Typography>
                </ItemInfo>
                <IconButton 
                  onClick={() => removeFromCart(item.ProductID)}
                  sx={{ color: '#ff4444' }}
                >
                  <DeleteIcon />
                </IconButton>
              </ItemDetails>
            </CartItem>
          ))}
        </CartGrid>

        <CartSummary>
          <Typography variant="h6" style={{ color: '#ff9900' }}>
            Total: <span style={{ color: '#ffa500' }}>${calculateTotal().toFixed(2)}</span>
          </Typography>
          <Button
            variant="contained"
            startIcon={<PaymentIcon />}
            onClick={() => navigate('/payment')}
            sx={{
              backgroundColor: '#ff9900',
              color: '#000',
              '&:hover': {
                backgroundColor: '#cc7a00',
              },
            }}
          >
            Proceed to Payment
          </Button>
        </CartSummary>
      </Container>
    </CartContainer>
  );
}

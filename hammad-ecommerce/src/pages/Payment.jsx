import React, { useState, useEffect } from 'react';
import styled, { keyframes } from 'styled-components';
import { useNavigate } from 'react-router-dom';
import { v4 as uuid } from 'uuid';
import axios from '../utils/api';

const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
`;

const Container = styled.div`
  background: linear-gradient(135deg, #000000 0%, #111111 100%);
  min-height: 100vh;
  padding: 40px 20px;
  color: #ff9900;
  display: flex;
  flex-direction: column;
  align-items: center;
`;

const PaymentForm = styled.form`
  background: rgba(255, 153, 0, 0.05);
  padding: 30px;
  border-radius: 15px;
  width: 100%;
  max-width: 500px;
  animation: ${fadeIn} 0.5s ease-out;
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 153, 0, 0.1);
`;

const Title = styled.h2`
  text-align: center;
  margin-bottom: 30px;
  color: #ff9900;
  font-size: 2rem;
`;

const FormGroup = styled.div`
  margin-bottom: 20px;
`;

const Label = styled.label`
  display: block;
  margin-bottom: 8px;
  color: #ff9900;
  font-weight: 500;
`;

const Input = styled.input`
  width: 100%;
  padding: 12px;
  border: 1px solid rgba(255, 153, 0, 0.3);
  border-radius: 8px;
  background: rgba(0, 0, 0, 0.5);
  color: white;
  font-size: 1rem;
  transition: all 0.3s ease;

  &:focus {
    outline: none;
    border-color: #ff9900;
    box-shadow: 0 0 0 2px rgba(255, 153, 0, 0.2);
  }

  &::placeholder {
    color: rgba(255, 255, 255, 0.5);
  }
`;

const CardDetails = styled.div`
  display: grid;
  grid-template-columns: 2fr 1fr 1fr;
  gap: 15px;
  margin-bottom: 20px;
`;

const SubmitButton = styled.button`
  width: 100%;
  padding: 15px;
  background: #ff9900;
  color: black;
  border: none;
  border-radius: 8px;
  font-size: 1.1rem;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    background: #ffa500;
    transform: translateY(-2px);
  }

  &:disabled {
    background: #666;
    cursor: not-allowed;
    transform: none;
  }
`;

const Receipt = styled.div`
  background: white;
  padding: 30px;
  border-radius: 15px;
  width: 100%;
  max-width: 500px;
  margin-top: 30px;
  color: black;
  animation: ${fadeIn} 0.5s ease-out;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
`;

const ReceiptHeader = styled.div`
  text-align: center;
  border-bottom: 2px dashed #ccc;
  padding-bottom: 20px;
  margin-bottom: 20px;
`;

const ReceiptTitle = styled.h2`
  color: #000;
  margin: 0;
  font-size: 1.8rem;
`;

const ReceiptInfo = styled.div`
  margin: 20px 0;
`;

const ReceiptRow = styled.div`
  display: flex;
  justify-content: space-between;
  margin: 10px 0;
  color: #333;
`;

const ReceiptTotal = styled.div`
  border-top: 2px dashed #ccc;
  margin-top: 20px;
  padding-top: 20px;
  font-weight: bold;
  font-size: 1.2rem;
`;

const PrintButton = styled.button`
  width: 100%;
  padding: 12px;
  background: #000;
  color: #ff9900;
  border: 2px solid #ff9900;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: bold;
  cursor: pointer;
  margin-top: 20px;
  transition: all 0.3s ease;

  &:hover {
    background: #ff9900;
    color: #000;
  }
`;

export default function Payment() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    name: ''
  });
  const [isProcessing, setIsProcessing] = useState(false);
  const [showReceipt, setShowReceipt] = useState(false);
  const [cartItems, setCartItems] = useState([]);
  const [total, setTotal] = useState(0);
  const [error, setError] = useState('');

  useEffect(() => {
    const items = JSON.parse(localStorage.getItem('cart')) || [];
    setCartItems(items);
    const totalAmount = items.reduce((sum, item) => sum + (item.Price * item.quantity), 0);
    setTotal(totalAmount);
  }, []);

  const validateExpiryDate = (date) => {
    const [month, year] = date.split('/');
    const currentDate = new Date();
    const currentYear = currentDate.getFullYear() % 100;
    const currentMonth = currentDate.getMonth() + 1;

    const expMonth = parseInt(month);
    const expYear = parseInt(year);

    if (expYear < currentYear || (expYear === currentYear && expMonth < currentMonth)) {
      return false;
    }
    return true;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    let formattedValue = value;

    switch (name) {
      case 'cardNumber':
        // Remove all non-digit characters
        formattedValue = value.replace(/\D/g, '');
        // Format with spaces after every 4 digits
        formattedValue = formattedValue.replace(/(\d{4})/g, '$1 ').trim();
        break;

      case 'expiryDate':
        // Remove all non-digit characters
        formattedValue = value.replace(/\D/g, '');
        // Format as MM/YY
        if (formattedValue.length >= 2) {
          formattedValue = formattedValue.slice(0, 2) + '/' + formattedValue.slice(2, 4);
        }
        break;

      case 'cvv':
        // Only allow digits
        formattedValue = value.replace(/\D/g, '');
        break;

      case 'name':
        // Allow letters, spaces, and hyphens
        formattedValue = value.replace(/[^a-zA-Z\s-]/g, '');
        break;

      default:
        // For any other field, just use the value as is
        formattedValue = value;
        break;
    }

    setFormData(prev => ({
      ...prev,
      [name]: formattedValue
    }));
  };

  const updateStock = async (items) => {
    try {
      for (const item of items) {
        await axios.put(`/api/products/${item.ProductID}`, {
          ...item,
          Stock: item.Stock - item.quantity
        });
      }
    } catch (error) {
      console.error('Error updating stock:', error);
      throw new Error('Failed to update stock');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    // Validate card number length
    if (formData.cardNumber.replace(/\s/g, '').length !== 16) {
      setError('Card number must be 16 digits');
      return;
    }

    // Validate expiry date
    if (!validateExpiryDate(formData.expiryDate)) {
      setError('Invalid expiry date');
      return;
    }

    // Validate CVV
    if (formData.cvv.length !== 3) {
      setError('CVV must be 3 digits');
      return;
    }

    // Validate name
    if (formData.name.length < 3) {
      setError('Please enter your full name');
      return;
    }

    setIsProcessing(true);

    try {
      // Update stock in database
      await updateStock(cartItems);

      // Simulate payment processing
      await new Promise(resolve => setTimeout(resolve, 2000));

      // Generate receipt data
      const receiptData = {
        id: uuid().slice(0, 8).toUpperCase(),
        date: new Date().toLocaleString(),
        items: cartItems,
        total: total,
        cardLast4: formData.cardNumber.replace(/\s/g, '').slice(-4),
        customerName: formData.name
      };

      // Store receipt in localStorage
      localStorage.setItem('lastReceipt', JSON.stringify(receiptData));
      
      // Clear cart
      localStorage.removeItem('cart');
      
      setIsProcessing(false);
      setShowReceipt(true);
    } catch (error) {
      setError('Payment failed. Please try again.');
      setIsProcessing(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  if (showReceipt) {
    const receipt = JSON.parse(localStorage.getItem('lastReceipt'));
    return (
      <Container>
        <Receipt>
          <ReceiptHeader>
            <ReceiptTitle>Hammad Store</ReceiptTitle>
            <p>Thank you for your purchase!</p>
          </ReceiptHeader>
          
          <ReceiptInfo>
            <ReceiptRow>
              <span>Receipt No:</span>
              <span>{receipt.id}</span>
            </ReceiptRow>
            <ReceiptRow>
              <span>Date:</span>
              <span>{receipt.date}</span>
            </ReceiptRow>
            <ReceiptRow>
              <span>Customer:</span>
              <span>{receipt.customerName}</span>
            </ReceiptRow>
            <ReceiptRow>
              <span>Payment Method:</span>
              <span>Card ending in {receipt.cardLast4}</span>
            </ReceiptRow>
          </ReceiptInfo>

          <div>
            <h3>Items:</h3>
            {receipt.items.map((item, index) => (
              <ReceiptRow key={index}>
                <span>{item.Name} x{item.quantity}</span>
                <span>${(item.Price * item.quantity).toFixed(2)}</span>
              </ReceiptRow>
            ))}
          </div>

          <ReceiptTotal>
            <ReceiptRow>
              <span>Total:</span>
              <span>${receipt.total.toFixed(2)}</span>
            </ReceiptRow>
          </ReceiptTotal>

          <PrintButton onClick={handlePrint}>Print Receipt</PrintButton>
          <PrintButton onClick={() => navigate('/')} style={{ marginTop: '10px' }}>
            Back to Home
          </PrintButton>
        </Receipt>
      </Container>
    );
  }

  return (
    <Container>
      <PaymentForm onSubmit={handleSubmit}>
        <Title>Payment Details</Title>
        
        {error && (
          <div style={{ 
            color: '#ff4444', 
            backgroundColor: 'rgba(255, 68, 68, 0.1)', 
            padding: '10px', 
            borderRadius: '8px',
            marginBottom: '20px',
            textAlign: 'center'
          }}>
            {error}
          </div>
        )}

        <FormGroup>
          <Label>Card Number</Label>
          <Input
            type="text"
            name="cardNumber"
            placeholder="1234 5678 9012 3456"
            value={formData.cardNumber}
            onChange={handleInputChange}
            maxLength="19"
            required
          />
        </FormGroup>

        <CardDetails>
          <FormGroup>
            <Label>Full Name</Label>
            <Input
              type="text"
              name="name"
              placeholder="Enter your full name"
              value={formData.name}
              onChange={handleInputChange}
              required
            />
          </FormGroup>

          <FormGroup>
            <Label>Expiry Date</Label>
            <Input
              type="text"
              name="expiryDate"
              placeholder="MM/YY"
              value={formData.expiryDate}
              onChange={handleInputChange}
              maxLength="5"
              required
            />
          </FormGroup>

          <FormGroup>
            <Label>CVV</Label>
            <Input
              type="text"
              name="cvv"
              placeholder="123"
              value={formData.cvv}
              onChange={handleInputChange}
              maxLength="3"
              required
            />
          </FormGroup>
        </CardDetails>

        <ReceiptRow style={{ color: '#ff9900', marginBottom: '20px' }}>
          <span>Total Amount:</span>
          <span>${total.toFixed(2)}</span>
        </ReceiptRow>

        <SubmitButton type="submit" disabled={isProcessing}>
          {isProcessing ? 'Processing...' : 'Pay Now'}
        </SubmitButton>
      </PaymentForm>
    </Container>
  );
}

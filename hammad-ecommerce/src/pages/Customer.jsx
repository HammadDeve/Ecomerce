import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import axios from '../utils/api';
import { useNavigate } from 'react-router-dom';

const Container = styled.div`
  background-color: #000;
  min-height: 100vh;
  padding: 20px;
  color: #ff9900;
`;

const BackButton = styled.button`
  background: transparent;
  border: 2px solid #ff9900;
  color: #ff9900;
  padding: 8px 16px;
  border-radius: 8px;
  cursor: pointer;
  font-weight: bold;
  display: flex;
  align-items: center;
  gap: 8px;
  transition: all 0.3s ease;
  margin-bottom: 20px;

  &:hover {
    background-color: #ff9900;
    color: #000;
    transform: translateX(-5px);
  }
`;

const FilterBar = styled.div`
  display: flex;
  align-items: center;
  margin-bottom: 20px;
  gap: 10px;
`;

const CategorySelect = styled.select`
  background: #000;
  color: #ff9900;
  padding: 8px 12px;
  border-radius: 6px;
  border: 1px solid #ff9900;
  font-size: 1rem;
  cursor: pointer;

  &:focus {
    outline: none;
    border-color: #ffa500;
  }
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 20px;
  padding: 20px 0;
`;

const Card = styled.div`
  background: #111;
  padding: 16px;
  border-radius: 10px;
  position: relative;
  overflow: hidden;
  transition: all 0.3s ease-in-out;
  display: flex;
  flex-direction: column;
  gap: 10px;
  opacity: ${props => props.inStock ? 1 : 0.6};
  pointer-events: ${props => props.inStock ? 'auto' : 'none'};

  &:hover .actions {
    opacity: 1;
    transform: translateY(0);
  }
`;

const Image = styled.img`
  width: 100%;
  height: 200px;
  object-fit: cover;
  border-radius: 8px;
`;

const Name = styled.h3`
  margin: 0;
  color: #ff9900;
  font-size: 1.2rem;
`;

const Price = styled.p`
  font-weight: bold;
  color: #ffa500;
  margin: 0;
  font-size: 1.1rem;
`;

const Desc = styled.p`
  font-size: 0.9rem;
  color: #ccc;
  margin: 0;
  flex-grow: 1;
`;

const Stock = styled.p`
  color: ${props => props.inStock ? '#4CAF50' : '#f44336'};
  font-size: 0.9rem;
  margin: 0;
`;

const Actions = styled.div`
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  background: #1a1a1add;
  padding: 12px;
  display: flex;
  justify-content: space-around;
  opacity: 0;
  transform: translateY(20px);
  transition: all 0.3s ease;
`;

const ActionButton = styled.button`
  background-color: #ff9900;
  color: #000;
  padding: 8px 16px;
  font-size: 0.9rem;
  border: none;
  border-radius: 50px;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    background-color: #cc7a00;
    transform: scale(1.05);
  }

  &:disabled {
    background-color: #666;
    cursor: not-allowed;
    transform: none;
  }
`;

const Loading = styled.p`
  color: #ff9900;
  font-size: 1.2rem;
  text-align: center;
  margin: 20px 0;
`;

const ErrorMessage = styled.p`
  color: #f44336;
  text-align: center;
  margin: 20px 0;
`;

export default function Customer() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem('cart')) || [];
    setCart(savedCart);
    fetchProducts();
    fetchCategories();
  }, []);

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await axios.get('/api/products');
      setProducts(res.data);
    } catch (err) {
      setError('Failed to fetch products. Please try again.');
      console.error('Error fetching products:', err);
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const res = await axios.get('/api/categories');
      setCategories(res.data);
    } catch (err) {
      console.error('Error fetching categories:', err);
      // Fallback to default categories
      setCategories([
        { CategoryID: 1, Name: 'Smartphone' },
        { CategoryID: 2, Name: 'Clothes' },
        { CategoryID: 3, Name: 'Shoes' },
        { CategoryID: 4, Name: 'Watches' }
      ]);
    }
  };

  const fetchByCategory = async (catId) => {
    try {
      setLoading(true);
      setError(null);
      if (!catId) {
        await fetchProducts();
      } else {
        const res = await axios.get(`/api/products/category/${catId}`);
        setProducts(res.data);
      }
      setSelectedCategory(catId);
    } catch (err) {
      setError('Failed to fetch category products. Please try again.');
      console.error('Error fetching category products:', err);
    } finally {
      setLoading(false);
    }
  };

  const addToCart = (product) => {
    if (product.Stock > 0) {
      setCart(prevCart => {
        const existingItem = prevCart.find(item => item.ProductID === product.ProductID);
        let newCart;
        
        if (existingItem) {
          newCart = prevCart.map(item =>
            item.ProductID === product.ProductID
              ? { ...item, quantity: item.quantity + 1 }
              : item
          );
        } else {
          newCart = [...prevCart, { ...product, quantity: 1 }];
        }
        
        localStorage.setItem('cart', JSON.stringify(newCart));
  
        window.dispatchEvent(new Event('cartUpdated'));
        return newCart;
      });
    }
  };

  const removeFromCart = (productId) => {
    setCart(prevCart => {
      const newCart = prevCart.filter(item => item.ProductID !== productId);
      localStorage.setItem('cart', JSON.stringify(newCart));
      window.dispatchEvent(new Event('cartUpdated'));
      return newCart;
    });
  };

  return (
    <Container>
      <BackButton onClick={() => navigate('/')}>
        ← Back to Home
      </BackButton>
      <h1 style={{ color: '#ff9900', marginBottom: '20px' }}>Browse Products</h1>

      <FilterBar>
        <CategorySelect
          value={selectedCategory}
          onChange={(e) => fetchByCategory(e.target.value)}
        >
          <option value="">All Categories</option>
          {categories.map(c => (
            <option key={c.CategoryID} value={c.CategoryID}>
              {c.Name}
            </option>
          ))}
        </CategorySelect>
      </FilterBar>

      {loading ? (
        <Loading>Loading products...</Loading>
      ) : error ? (
        <ErrorMessage>{error}</ErrorMessage>
      ) : (
        <Grid>
          {products.map((product) => (
            <Card key={product.ProductID} inStock={product.Stock > 0}>
              <Image 
                src={product.ImageURL || 'https://via.placeholder.com/300x200?text=No+Image'} 
                alt={product.Name}
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = 'https://via.placeholder.com/300x200?text=No+Image';
                }}
              />
              <Name>{product.Name}</Name>
              <Price>${product.Price}</Price>
              <Desc>{product.Description}</Desc>
              <Stock inStock={product.Stock > 0}>
                {product.Stock > 0 ? `In Stock: ${product.Stock}` : 'Out of Stock'}
              </Stock>
              <Actions className="actions">
                {!cart.some(item => item.ProductID === product.ProductID) ? (
                  <>
                    <ActionButton 
                      onClick={() => addToCart(product)}
                      disabled={product.Stock === 0}
                    >
                      Add to Cart
                    </ActionButton>
                    <ActionButton 
                      onClick={() => navigate('/payment')}
                      disabled={product.Stock === 0}
                    >
                      Buy Now
                    </ActionButton>
                  </>
                ) : (
                  <ActionButton onClick={() => removeFromCart(product.ProductID)}>
                    Remove from Cart
                  </ActionButton>
                )}
              </Actions>
            </Card>
          ))}
        </Grid>
      )}
    </Container>
  );
}

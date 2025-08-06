import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import axios from '../utils/api';
import { useNavigate } from 'react-router-dom';

const Container = styled.div`
  background: ${({ theme }) => theme.colors.background};
  color: ${({ theme }) => theme.colors.text};
  min-height: 100vh;
  padding: 20px;
`;

const TopBar = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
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

const Button = styled.button`
  background-color: #ff9900;
  color: black;
  padding: 12px 24px;
  font-weight: bold;
  border-radius: 8px;
  border: none;
  cursor: pointer;
  transition: all 0.3s ease;
  flex: 1;

  &:hover {
    background-color: #cc7a00;
    transform: translateY(-2px);
  }
`;

const AddProductButton = styled(Button)`
  padding: 8px 16px;
  font-size: 0.9rem;
  flex: 0;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 20px;
  padding: 20px 0;
`;

const Card = styled.div`
  background: #111;
  padding: 16px;
  border-radius: 10px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 5px 15px rgba(255, 153, 0, 0.1);
  }
`;

const ProductImage = styled.img`
  width: 100%;
  height: 200px;
  object-fit: cover;
  border-radius: 8px 8px 0 0;
  background-color: #f5f5f5;
  display: block;
`;

const ProductInfo = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const ProductName = styled.h3`
  margin: 0;
  color: ${({ theme }) => theme.colors.primary};
  font-size: 1.2rem;
`;

const ProductDescription = styled.p`
  margin: 0;
  color: #ccc;
  font-size: 0.9rem;
  flex-grow: 1;
`;

const ProductPrice = styled.p`
  margin: 0;
  color: ${({ theme }) => theme.colors.secondary};
  font-weight: bold;
  font-size: 1.1rem;
`;

const ProductStock = styled.p`
  margin: 0;
  color: ${props => props.$inStock ? '#4CAF50' : '#f44336'};
  font-size: 0.9rem;
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: 8px;
  margin-top: auto;
`;

const DeleteButton = styled(Button)`
  background-color: #f44336;
  color: white;
  flex: 1;

  &:hover {
    background-color: #d32f2f;
  }
`;

const UpdateButton = styled(Button)`
  background-color: #2196F3;
  color: white;
  flex: 1;

  &:hover {
    background-color: #1976D2;
  }
`;

const Modal = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.8);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
  padding: 20px;
  overflow-y: auto;
`;

const ModalContent = styled.div`
  background: #111;
  padding: 32px;
  border-radius: 16px;
  width: 90%;
  max-width: 600px;
  color: ${({ theme }) => theme.colors.text};
  margin: auto;
  max-height: 90vh;
  overflow-y: auto;
  box-shadow: 0 8px 32px rgba(255, 153, 0, 0.1);
  border: 1px solid rgba(255, 153, 0, 0.1);
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 20px;
  width: 100%;
`;

const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const Label = styled.label`
  color: #ff9900;
  font-weight: 500;
  font-size: 0.9rem;
`;

const Input = styled.input`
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

const TextArea = styled.textarea`
  padding: 12px;
  border: 1px solid rgba(255, 153, 0, 0.3);
  border-radius: 8px;
  background: rgba(0, 0, 0, 0.5);
  color: white;
  font-size: 1rem;
  min-height: 100px;
  resize: vertical;
  transition: all 0.3s ease;

  &:focus {
    outline: none;
    border-color: #ff9900;
    box-shadow: 0 0 0 2px rgba(255, 153, 0, 0.2);
  }
`;

const Select = styled.select`
  padding: 12px;
  border: 1px solid rgba(255, 153, 0, 0.3);
  border-radius: 8px;
  background: rgba(0, 0, 0, 0.5);
  color: white;
  font-size: 1rem;
  cursor: pointer;
  transition: all 0.3s ease;

  &:focus {
    outline: none;
    border-color: #ff9900;
    box-shadow: 0 0 0 2px rgba(255, 153, 0, 0.2);
  }

  option {
    background: #000;
    color: white;
  }
`;

const ModalButtons = styled.div`
  display: flex;
  gap: 12px;
  margin-top: 20px;
`;

const CancelButton = styled(Button)`
  background-color: #666;
  color: white;

  &:hover {
    background-color: #444;
  }
`;

const FileInput = styled.input`
  display: none;
`;

const FileLabel = styled.label`
  padding: 8px 12px;
  border: 1px solid ${({ theme }) => theme.colors.primary};
  border-radius: 6px;
  background: #000;
  color: white;
  font-size: 1rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  transition: all 0.3s ease;

  &:hover {
    background: ${({ theme }) => theme.colors.primary};
    color: black;
  }
`;

const FileName = styled.span`
  color: ${({ theme }) => theme.colors.primary};
  font-size: 0.9rem;
  margin-top: 4px;
`;

const FilePreview = styled.img`
  max-width: 100%;
  max-height: 200px;
  object-fit: contain;
  margin-top: 8px;
  border-radius: 4px;
  display: ${props => props.show ? 'block' : 'none'};
`;

export default function Admin() {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [previewUrl, setPreviewUrl] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    stock: '',
    categoryId: '',
    image: ''
  });
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    fetchProducts();
    fetchCategories();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await axios.get('/api/products');
      setProducts(res.data);
    } catch (error) {
      console.error('Error fetching products:', error);
    }
  };

  const fetchCategories = async () => {
    try {
      const res = await axios.get('/api/categories');
      setCategories(res.data);
    } catch (error) {
      console.error('Error fetching categories:', error);
      setCategories([
        { CategoryID: 1, Name: 'Smartphone' },
        { CategoryID: 2, Name: 'Clothes' },
        { CategoryID: 3, Name: 'Shoes' },
        { CategoryID: 4, Name: 'Watches' }
      ]);
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      description: '',
      price: '',
      stock: '',
      categoryId: '',
      image: ''
    });
    setSelectedProduct(null);
    setIsUpdating(false);
    setPreviewUrl('');
  };

  const handleUpdateClick = (product) => {
    setSelectedProduct(product);
    setIsUpdating(true);
    setFormData({
      name: product.Name,
      description: product.Description,
      price: product.Price,
      stock: product.Stock,
      categoryId: product.CategoryID,
      image: product.ImageURL || ''
    });
    setPreviewUrl(product.ImageURL || '');
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const productData = {
        Name: formData.name,
        Description: formData.description,
        Price: parseFloat(formData.price),
        Stock: parseInt(formData.stock),
        CategoryID: parseInt(formData.categoryId),
        ImageURL: formData.image // ✅ Correct field name for backend
      };

      if (isUpdating && selectedProduct) {
        await axios.put(`/api/products/${selectedProduct.ProductID}`, productData);
      } else {
        await axios.post('/api/products', productData);
      }

      setShowModal(false);
      resetForm();
      fetchProducts();
    } catch (error) {
      console.error('Error saving product:', error);
      alert('Failed to save product. Please try again.');
    }
  };

  const deleteProduct = async (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        await axios.delete(`/api/products/${id}`);
        fetchProducts();
      } catch (error) {
        console.error('Error deleting product:', error);
        alert('Failed to delete product. Please try again.');
      }
    }
  };

  return (
    <Container>
      <BackButton onClick={() => navigate('/')}>
        ← Back to Home
      </BackButton>
      <TopBar>
        <h1>Admin Panel</h1>
        <AddProductButton onClick={() => {
          resetForm();
          setShowModal(true);
        }}>Add Product</AddProductButton>
      </TopBar>

      <Grid>
        {products.map((product) => (
          <Card key={product.ProductID}>
            <ProductImage
              src={product.ImageURL || 'https://via.placeholder.com/300x200?text=No+Image'}
              alt={product.Name}
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = 'https://via.placeholder.com/300x200?text=No+Image';
              }}
            />
            <ProductInfo>
              <ProductName>{product.Name}</ProductName>
              <ProductDescription>{product.Description}</ProductDescription>
              <ProductPrice>${product.Price}</ProductPrice>
              <ProductStock $inStock={product.Stock > 0}>
                {product.Stock > 0 ? `In Stock: ${product.Stock}` : 'Out of Stock'}
              </ProductStock>
              <p>Category: {categories.find(c => c.CategoryID === product.CategoryID)?.Name || 'Unknown'}</p>
            </ProductInfo>
            <ButtonGroup>
              <UpdateButton onClick={() => handleUpdateClick(product)}>Update</UpdateButton>
              <DeleteButton onClick={() => deleteProduct(product.ProductID)}>Delete</DeleteButton>
            </ButtonGroup>
          </Card>
        ))}
      </Grid>

      {showModal && (
        <Modal>
          <ModalContent>
            <h2 style={{ color: '#ff9900', marginBottom: '24px' }}>
              {isUpdating ? 'Update Product' : 'Add New Product'}
            </h2>
            <Form onSubmit={handleSubmit}>
              <FormGroup>
                <Label>Product Name</Label>
                <Input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Enter product name"
                  required
                />
              </FormGroup>
              <FormGroup>
                <Label>Description</Label>
                <TextArea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Enter product description"
                  required
                />
              </FormGroup>
              <FormGroup>
                <Label>Price ($)</Label>
                <Input
                  type="number"
                  value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                  placeholder="Enter price"
                  min="0"
                  step="0.01"
                  required
                />
              </FormGroup>
              <FormGroup>
                <Label>Stock Quantity</Label>
                <Input
                  type="number"
                  value={formData.stock}
                  onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
                  placeholder="Enter stock quantity"
                  min="0"
                  required
                />
              </FormGroup>
              <FormGroup>
                <Label>Category</Label>
                <Select
                  value={formData.categoryId}
                  onChange={(e) => setFormData({ ...formData, categoryId: e.target.value })}
                  required
                >
                  <option value="">Select Category</option>
                  {categories.map(cat => (
                    <option key={cat.CategoryID} value={cat.CategoryID}>{cat.Name}</option>
                  ))}
                </Select>
              </FormGroup>
              <FormGroup>
                <Label>Image URL</Label>
                <Input
                  type="text"
                  value={formData.image}
                  onChange={(e) => {
                    setFormData({ ...formData, image: e.target.value });
                    setPreviewUrl(e.target.value);
                  }}
                  placeholder="Enter image URL or paste base64 image data"
                />
                {previewUrl && (
                  <div style={{ marginTop: '12px' }}>
                    <Label>Image Preview</Label>
                    <FilePreview src={previewUrl} show={true} />
                  </div>
                )}
              </FormGroup>

              <ModalButtons>
                <Button type="submit">{isUpdating ? 'Update Product' : 'Add Product'}</Button>
                <CancelButton onClick={() => { setShowModal(false); resetForm(); }} type="button">
                  Cancel
                </CancelButton>
              </ModalButtons>
            </Form>
          </ModalContent>
        </Modal>
      )}
    </Container>
  );
}

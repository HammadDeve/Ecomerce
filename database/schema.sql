-- 1. Categories Table
CREATE TABLE Categories (
    CategoryID INT PRIMARY KEY IDENTITY,
    Name VARCHAR(100) NOT NULL
);

-- Seed default categories
INSERT INTO Categories (Name) VALUES 
('Smartphone'),
('Clothes'),
('Shoes'),
('Watches');

-- 2. Customers Table
CREATE TABLE Customers (
    CustomerID INT PRIMARY KEY IDENTITY,
    FullName VARCHAR(255),
    Email VARCHAR(255) UNIQUE NOT NULL,
    PasswordHash VARCHAR(255) NOT NULL,
    CreatedAt DATETIME DEFAULT GETDATE()
);

-- 3. Products Table (with Base64 image support)
CREATE TABLE Products (
    ProductID INT PRIMARY KEY IDENTITY,
    Name VARCHAR(255) NOT NULL,
    Description TEXT,
    Price DECIMAL(10, 2) NOT NULL,
    Stock INT NOT NULL,
    ImageURL VARCHAR(MAX), -- For Base64 or long image URLs
    CategoryID INT FOREIGN KEY REFERENCES Categories(CategoryID),
    CreatedAt DATETIME DEFAULT GETDATE()
);

-- 4. Discounted Products Table
CREATE TABLE DiscountedProducts (
    DiscountID INT PRIMARY KEY IDENTITY,
    ProductID INT FOREIGN KEY REFERENCES Products(ProductID),
    DiscountPercentage DECIMAL(5,2) NOT NULL, -- e.g. 20.00 for 20%
    StartDate DATETIME,
    EndDate DATETIME
);

-- 5. Carts Table
CREATE TABLE Carts (
    CartID INT PRIMARY KEY IDENTITY,
    CustomerID INT FOREIGN KEY REFERENCES Customers(CustomerID)
);

-- 6. Cart Items Table
CREATE TABLE CartItems (
    CartItemID INT PRIMARY KEY IDENTITY,
    CartID INT FOREIGN KEY REFERENCES Carts(CartID),
    ProductID INT FOREIGN KEY REFERENCES Products(ProductID),
    Quantity INT NOT NULL
);

-- 7. Orders Table
CREATE TABLE Orders (
    OrderID INT PRIMARY KEY IDENTITY,
    CustomerID INT FOREIGN KEY REFERENCES Customers(CustomerID),
    TotalAmount DECIMAL(10,2),
    OrderDate DATETIME DEFAULT GETDATE(),
    Status VARCHAR(50) DEFAULT 'Pending'
);

-- 8. Order Items Table
CREATE TABLE OrderItems (
    OrderItemID INT PRIMARY KEY IDENTITY,
    OrderID INT FOREIGN KEY REFERENCES Orders(OrderID),
    ProductID INT FOREIGN KEY REFERENCES Products(ProductID),
    Quantity INT NOT NULL,
    PriceAtPurchase DECIMAL(10,2) NOT NULL
);

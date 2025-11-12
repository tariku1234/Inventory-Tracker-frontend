# Inventory Management System

A full-stack inventory management application built with React.js frontend and Node.js/Express backend, featuring JWT authentication and role-based access control.

## Features

- **JWT Authentication**: Secure login with token-based authentication
- **Role-Based Access Control (RBAC)**: 
  - **Admin**: Can add, update, and delete products
  - **Staff**: Can only view and update stock counts
- **Product Management**: Add, view, edit, and delete products
- **Search Functionality**: Search products by name or category
- **Stock Tracking**: Visual indicators for stock levels (In Stock, Low Stock, Critical)
- **Responsive Design**: Works seamlessly on desktop and mobile devices

## Project Structure

\`\`\`
inventory-tracker-system/
├── server/
│   ├── index.js                 # Express server entry point
│   ├── package.json
│   ├── models/
│   │   ├── User.js             # User model with password hashing
│   │   └── Product.js          # Product model
│   ├── routes/
│   │   ├── auth.js             # Authentication routes
│   │   └── products.js         # Product CRUD routes
│   ├── middleware/
│   │   └── auth.js             # JWT verification & role enforcement
│   └── scripts/
│       └── seed.js             # Database seeding script
│
└── client/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── components/
    │   │   ├── ProductList.js
    │   │   ├── ProductItem.js
    │   │   └── ProductForm.js
    │   ├── pages/
    │   │   ├── LoginPage.js
    │   │   └── Dashboard.js
    │   ├── styles/
    │   │   ├── index.css
    │   │   ├── LoginPage.css
    │   │   ├── Dashboard.css
    │   │   ├── ProductList.css
    │   │   ├── ProductItem.css
    │   │   └── ProductForm.css
    │   ├── App.js
    │   └── index.js
    └── package.json
\`\`\`

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### Backend Setup

1. Navigate to the server directory:
\`\`\`bash
cd server
\`\`\`

2. Install dependencies:
\`\`\`bash
npm install
\`\`\`

3. Create a `.env` file in the server directory:
\`\`\`
MONGODB_URI=mongodb://localhost:27017/inventory
JWT_SECRET=your-secret-key-change-in-production
PORT=5000
\`\`\`

4. Seed the database with demo users and products:
\`\`\`bash
node scripts/seed.js
\`\`\`

5. Start the server:
\`\`\`bash
npm start
\`\`\`

The server will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the client directory:
\`\`\`bash
cd client
\`\`\`

2. Install dependencies:
\`\`\`bash
npm install
\`\`\`

3. Create a `.env` file in the client directory (optional):
\`\`\`
REACT_APP_API_URL=http://localhost:5000/api
\`\`\`

4. Start the React development server:
\`\`\`bash
npm start
\`\`\`

The client will run on `http://localhost:3000`

## Running the Full Application

From the root directory, you can run both servers concurrently:
\`\`\`bash
npm run dev
\`\`\`

## Test Credentials

After seeding the database:

### Admin User
- Username: `admin`
- Password: `admin123`

### Staff User
- Username: `staff`
- Password: `staff123`

## API Endpoints

### Authentication
- **POST** `/api/auth/login` - Login and receive JWT token

### Products
- **GET** `/api/products` - List all products (authenticated users)
  - Query params: `search` (optional)
- **GET** `/api/products/:id` - Get single product
- **POST** `/api/products` - Create product (admin only)
- **PUT** `/api/products/:id` - Update product details (admin only)
- **PUT** `/api/products/:id/stock` - Update stock quantity (all authenticated users)
- **DELETE** `/api/products/:id` - Delete product (admin only)

## JWT Authentication Flow

1. User logs in with username and password
2. Server validates credentials and returns JWT token
3. Token is stored in localStorage on the client
4. Token is sent in Authorization header for all subsequent requests
5. Server verifies token and enforces role-based access control
6. Token expires after 7 days (configurable)

### Token Lifetime & Refresh Strategy

- **Token Lifetime**: 7 days (set in `server/middleware/auth.js`)
- **Refresh Strategy**: Tokens are not automatically refreshed. Users must log in again when their token expires.
- **Production Recommendation**: Implement refresh token rotation for better security.

## Role-Based Access Control (RBAC)

### Admin Capabilities
- View all products
- Create new products
- Update product details and stock
- Delete products

### Staff Capabilities
- View all products
- Update stock quantities only
- Cannot create, update details, or delete products

## Architecture Diagram

\`\`\`
┌─────────────────────────────────────────────────────────────┐
│                     React Frontend                           │
│  ┌────────────────┐  ┌─────────────┐  ┌────────────────┐   │
│  │  Login Page    │  │  Dashboard  │  │  Components    │   │
│  │  - Auth UI     │  │  - Products │  │  - ProductForm │   │
│  │  - Token Store │  │  - Search   │  │  - ProductList │   │
│  └────────────────┘  └─────────────┘  └────────────────┘   │
└─────────────────────────────────────────────────────────────┘
                           ↓ API Requests ↑
                    (JWT Token in Headers)
┌─────────────────────────────────────────────────────────────┐
│                  Express.js Backend                          │
│  ┌───────────────┐  ┌──────────────┐  ┌────────────────┐   │
│  │  Auth Routes  │  │ Product      │  │  RBAC          │   │
│  │  - /login     │  │ Routes       │  │  Middleware    │   │
│  │  - JWT Gen    │  │  - GET       │  │  - Role Check  │   │
│  │  - Validation │  │  - POST      │  │  - Token Verify│   │
│  │               │  │  - PUT/DEL   │  │                │   │
│  └───────────────┘  └──────────────┘  └────────────────┘   │
└─────────────────────────────────────────────────────────────┘
                           ↓ Data ↑
┌─────────────────────────────────────────────────────────────┐
│                  MongoDB Database                           │
│  ┌─────────────────┐  ┌──────────────────┐               │
│  │  Users          │  │  Products        │               │
│  │  - id           │  │  - id            │               │
│  │  - username     │  │  - name          │               │
│  │  - password     │  │  - quantity      │               │
│  │  - role         │  │  - price         │               │
│  │  - createdAt    │  │  - category      │               │
│  └─────────────────┘  └──────────────────┘               │
└─────────────────────────────────────────────────────────────┘
\`\`\`

## Security Considerations

1. **Password Hashing**: Passwords are hashed using bcryptjs before storage
2. **JWT Verification**: All protected routes verify the JWT token
3. **Role Enforcement**: Middleware enforces role-based access control
4. **CORS**: Configured to prevent unauthorized cross-origin requests
5. **Production**: 
   - Change JWT_SECRET in environment variables
   - Use HTTPS for all communications
   - Implement rate limiting
   - Use secure MongoDB credentials

## Future Enhancements

- [ ] Implement refresh token rotation
- [ ] Add pagination for product listings
- [ ] Implement product categories management
- [ ] Add inventory history/audit logs
- [ ] Email notifications for low stock
- [ ] Advanced filtering and sorting options
- [ ] Export data to CSV/Excel
- [ ] Real-time updates with WebSockets

## License

MIT

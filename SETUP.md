# Truck Management System - Setup Guide

## Prerequisites

Before you begin, ensure you have the following installed:

- Node.js v14 or higher
- MongoDB (local installation or MongoDB Atlas account)
- Git
- npm or yarn

## Step-by-Step Setup Instructions

### 1. Clone or Extract the Project

```bash
# Navigate to the TMS folder
cd TMS
```

### 2. Backend Setup

#### 2.1 Install Backend Dependencies

```bash
cd server
npm install
```

#### 2.2 Setup MongoDB

Option A - Local MongoDB:

```bash
# Make sure MongoDB service is running
# On Windows: mongod is running as a service
# On Mac: brew services start mongodb-community
```

Option B - MongoDB Atlas (Cloud):

- Go to https://www.mongodb.com/cloud/atlas
- Create a free cluster
- Get your connection string

#### 2.3 Configure Environment Variables

```bash
# In server/ directory, create a .env file or copy from .env.example
# Edit the following variables:

PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/tms
JWT_SECRET=your_super_secret_key_here
JWT_EXPIRE=7d
CLIENT_URL=http://localhost:3000
```

#### 2.4 Start Backend Server

```bash
# From server/ directory
npm start
# Or with auto-reload (development)
npm run dev
```

You should see:

```
Server is running on port 5000
MongoDB connected
```

### 3. Frontend Setup

#### 3.1 Install Frontend Dependencies (in another terminal)

```bash
# From project root, navigate to client
cd client
npm install
```

#### 3.2 Optional: Configure Environment (optional)

```bash
# Create .env file (optional)
REACT_APP_API_URL=http://localhost:5000
```

#### 3.3 Start Frontend Development Server

```bash
# From client/ directory
npm start
```

The browser will automatically open to `http://localhost:3000`

## 4. Test the Application

### Create Test Accounts

1. **admin Account** (for Admin Dashboard):
   - Go to Register page
   - Fill in details
   - Select role: `Admin` (You may need to change this in register form)
   - Complete registration

2. **customer Account** (for Customer Dashboard):
   - Go to Register page
   - Fill in details
   - Select role: `Customer`
   - Complete registration

3. **driver Account** (for Driver Dashboard):
   - Go to Register page
   - Fill in details
   - Select role: `Driver`
   - Complete registration

### Test Different Features

#### Customer Features

- Login with customer account
- Click "Place Order"
- Fill in pickup and delivery locations
- Track order status

#### Driver Features

- Login with driver account
- View assigned trips
- Record expenses
- Update trip status

#### Admin Features

- Login with admin account
- Access admin dashboard
- View statistics
- Manage users, trucks, drivers
- View performance reports

## 5. Project Structure Quick Reference

```
TMS/
├── server/
│   ├── models/         # Database schemas (User, Truck, Order, Trip, Expense)
│   ├── routes/         # API endpoint definitions
│   ├── controllers/    # Business logic for routes
│   ├── middleware/     # Authentication and validation
│   ├── server.js       # Express app setup
│   └── package.json    # Backend dependencies
│
├── client/
│   ├── public/         # Static HTML and assets
│   ├── src/
│   │   ├── pages/      # Page components (Login, Dashboard, etc.)
│   │   ├── components/ # Reusable components
│   │   ├── services/   # API service functions
│   │   ├── context/    # React Context (Auth)
│   │   ├── App.js      # Main app component
│   │   └── index.js    # React entry point
│   └── package.json    # Frontend dependencies
│
├── README.md           # Project overview
├── SETUP.md           # This file
└── .gitignore         # Git ignore file
```

## 6. API Endpoints Summary

### Authentication

- `POST /api/auth/register` - Create new user account
- `POST /api/auth/login` - Login to account
- `GET /api/auth/me` - Get current user info

### Orders

- `POST /api/orders` - Create new order
- `GET /api/orders` - Get all orders (admin only)
- `GET /api/orders/customer/my-orders` - Get customer's orders
- `PATCH /api/orders/:id/status` - Update order status

### Trucks

- `POST /api/trucks` - Add new truck
- `GET /api/trucks` - Get all trucks
- `GET /api/trucks/available` - Get available trucks
- `PATCH /api/trucks/:id` - Update truck details
- `PATCH /api/trucks/:id/location` - Update GPS location

### Trips

- `POST /api/trips` - Create new trip
- `GET /api/trips` - Get all trips
- `POST /api/trips/:id/gps` - Add GPS tracking point
- `POST /api/trips/:id/complete` - Mark trip as completed

### Expenses

- `POST /api/expenses` - Record expense
- `GET /api/expenses` - Get all expenses
- `PATCH /api/expenses/:id/approve` - Approve expense

### Admin

- `GET /api/admin/dashboard/stats` - Get dashboard statistics
- `GET /api/admin/reports/fleet-performance` - Fleet report
- `GET /api/admin/reports/revenue` - Revenue report

## 7. Troubleshooting

### Backend Issues

**MongoDB Connection Error**

```
Solution:
1. Check if MongoDB service is running
2. Verify MONGODB_URI in .env file
3. If using Atlas, ensure IP whitelist is configured
```

**Port Already in Use**

```
Solution:
1. Change PORT in .env to an available port
2. Or kill the process using port 5000
```

**Dependencies Installation Failed**

```
Solution:
1. Delete node_modules and package-lock.json
2. Clear npm cache: npm cache clean --force
3. Re-run: npm install
```

### Frontend Issues

**npm start fails**

```
Solution:
1. Delete node_modules: rm -rf node_modules
2. Clear npm cache: npm cache clean --force
3. Reinstall: npm install
4. Try again: npm start
```

**Cannot connect to backend**

```
Solution:
1. Ensure backend is running on port 5000
2. Check REACT_APP_API_URL in .env
3. Verify CORS settings in server.js
```

**Port 3000 already in use**

```
Solution:
1. Kill process using port 3000
2. Or set PORT environment variable: PORT=3001 npm start
```

## 8. Development Tips

### Hot Reload

- Backend: Uses nodemon, automatically restarts on file changes
- Frontend: React automatically refreshes when files change

### Debugging

- Backend: Check console logs in terminal
- Frontend: Use browser DevTools (F12)
- API: Use Postman or VS Code REST Client

### Making Changes

1. Backend: Edit files in `server/` - server restarts automatically
2. Frontend: Edit files in `client/src/` - app refreshes automatically
3. Database changes: Update models in `server/models/`
4. API changes: Update routes in `server/routes/`

## 9. Production Deployment

Before deploying:

1. Change `NODE_ENV` to `production`
2. Update `JWT_SECRET` to a strong random string
3. Update database connection to production MongoDB
4. Update `CLIENT_URL` to production frontend URL
5. Build React app: `npm run build` in client folder

## 10. Next Steps

### Frontend Components to Implement

- [ ] Complete Order Form with location picker
- [ ] Real-time GPS tracking map
- [ ] Trip details and management
- [ ] Expense management interface
- [ ] Reports and analytics dashboard
- [ ] User profile management
- [ ] Notification system

### Backend Features to Add

- [ ] Email notifications
- [ ] SMS alerts
- [ ] Payment integration
- [ ] Route optimization algorithm
- [ ] Invoice generation
- [ ] Advanced reporting

### DevOps

- [ ] Docker containerization
- [ ] CI/CD pipeline setup
- [ ] SSL certificates
- [ ] CDN configuration
- [ ] Load balancing

## Support

For issues:

1. Check the troubleshooting section above
2. Check browser console for frontend errors
3. Check terminal for backend errors
4. Review the README.md for more information

---

**Happy coding! 🚀**

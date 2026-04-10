# Truck Management System (TMS)

A comprehensive web-based application that automates and manages logistics operations efficiently. The system provides real-time truck tracking, route optimization, expense management, and performance monitoring.

## 📋 Features

### For Customers

- Place transportation orders with pickup and delivery locations
- Track deliveries in real-time with GPS tracking
- View order history and delivery status
- Provide ratings and feedback on deliveries
- Manage multiple orders

### For Drivers

- Accept assigned trips
- Real-time GPS tracking during trips
- Record trip expenses (fuel, toll, food, maintenance)
- View trip details and route information
- Update trip status

### For Fleet Managers/Admins

- Manage trucks, drivers, and orders
- Assign orders to trips and drivers
- Monitor real-time truck locations
- View comprehensive performance reports
- Manage expenses and approvals
- Track financial metrics (revenue, expenses, profit)
- User management and system monitoring

### System Features

- User authentication and role-based access
- Real-time GPS tracking with Socket.IO
- Route optimization and ETA calculation
- Automatic order numbering
- Expense tracking and approval workflow
- Comprehensive reporting and analytics
- RESTful API architecture

## 🛠️ Tech Stack

### Backend

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB
- **Real-time**: Socket.IO
- **Authentication**: JWT (JSON Web Tokens)
- **Password Security**: bcryptjs

### Frontend

- **Framework**: React 18
- **Routing**: React Router v6
- **HTTP Client**: Axios
- **Real-time**: Socket.IO Client
- **Styling**: Tailwind CSS
- **Icons**: Lucide React, Tabler Icons
- **Maps**: Leaflet & React-Leaflet

## 📁 Project Structure

```
TMS/
├── server/                 # Backend application
│   ├── models/            # MongoDB schemas
│   ├── routes/            # API routes
│   ├── controllers/        # Route controllers
│   ├── middleware/         # Custom middleware
│   ├── config/            # Configuration files
│   ├── server.js          # Main server file
│   ├── package.json       # Backend dependencies
│   └── .env               # Environment variables
│
├── client/                # Frontend application
│   ├── public/            # Static files
│   ├── src/
│   │   ├── components/    # Reusable React components
│   │   ├── pages/         # Page components
│   │   ├── services/      # API services
│   │   ├── context/       # React Context (Auth)
│   │   ├── App.js         # Main App component
│   │   ├── index.js       # Entry point
│   │   └── index.css      # Global styles
│   ├── package.json       # Frontend dependencies
│   └── .env               # Frontend environment variables
│
├── .gitignore
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### Backend Setup

1. Navigate to server directory:

```bash
cd server
```

2. Install dependencies:

```bash
npm install
```

3. Create `.env` file with the following variables:

```
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/tms
JWT_SECRET=your_jwt_secret_key_change_in_production
JWT_EXPIRE=7d
CLIENT_URL=http://localhost:3000
```

4. Start MongoDB service

5. Run the server:

```bash
npm start
# Or with auto-reload
npm run dev
```

The server will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to client directory:

```bash
cd client
```

2. Install dependencies:

```bash
npm install
```

3. Create `.env` file (optional):

```
REACT_APP_API_URL=http://localhost:5000
```

4. Start the development server:

```bash
npm start
```

The app will run on `http://localhost:3000`

## 🔌 API Documentation

### Authentication

- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user
- `POST /api/auth/logout` - User logout

### Orders

- `POST /api/orders` - Create order
- `GET /api/orders` - Get all orders
- `GET /api/orders/:id` - Get order by ID
- `PATCH /api/orders/:id/status` - Update order status
- `PATCH /api/orders/:id/assign-trip` - Assign order to trip

### Trucks

- `POST /api/trucks` - Add truck
- `GET /api/trucks` - Get all trucks
- `GET /api/trucks/available` - Get available trucks
- `PATCH /api/trucks/:id` - Update truck
- `PATCH /api/trucks/:id/location` - Update GPS location
- `PATCH /api/trucks/:id/assign-driver` - Assign driver

### Trips

- `POST /api/trips` - Create trip
- `GET /api/trips` - Get all trips
- `GET /api/trips/:id` - Get trip by ID
- `PATCH /api/trips/:id/status` - Update trip status
- `POST /api/trips/:id/gps` - Add GPS tracking point

### Expenses

- `POST /api/expenses` - Create expense
- `GET /api/expenses` - Get all expenses
- `PATCH /api/expenses/:id/approve` - Approve expense
- `PATCH /api/expenses/:id/reject` - Reject expense

### Admin

- `GET /api/admin/dashboard/stats` - Dashboard statistics
- `GET /api/admin/reports/fleet-performance` - Fleet performance report
- `GET /api/admin/reports/driver-performance` - Driver performance report
- `GET /api/admin/reports/revenue` - Revenue report

## 👥 User Roles

1. **Customer**: Can place orders, track deliveries, provide feedback
2. **Driver**: Can accept trips, track location, record expenses
3. **Fleet Manager**: Can manage trucks, drivers, and view reports
4. **Admin**: Full system access, user management, all reports

## 🔐 Security

- Passwords are hashed using bcryptjs
- JWT tokens for authentication
- Role-based access control (RBAC)
- Protected API endpoints
- CORS enabled for frontend

## 📊 Database Models

- **User**: Customers, drivers, admins, fleet managers
- **Truck**: Fleet vehicles with maintenance history
- **Order**: Customer transportation requests
- **Trip**: Delivery routes with multiple orders
- **Expense**: Trip-related costs
- **Review**: Customer feedback and ratings

## 🌐 Real-time Features

Socket.IO is used for:

- Real-time GPS location updates
- Live trip tracking
- Notification delivery
- Status updates

## 📈 Future Enhancements

- Advanced route optimization with map integration
- Machine learning for demand forecasting
- Mobile app for drivers
- Payment integration
- SMS/Email notifications
- Invoice generation
- Predictive maintenance alerts
- Driver performance analytics

## 📝 License

This project is licensed under ISC License

## 👨‍💻 Contributing

Feel free to fork this project and create pull requests for any improvements.

## 📧 Support

For issues and questions, please create an issue in the repository.

---

**Built with ❤️ for efficient truck management**

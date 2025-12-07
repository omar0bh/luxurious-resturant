# Luxe Restaurant Platform

A complete, responsive restaurant platform built with React featuring a public website, user account system, and admin dashboard.

## Features

### Public Website
- **Home**: Hero section with call-to-action buttons
- **Menu**: Browse dishes with filtering by category and dietary preferences
- **Dish Details**: View detailed information including nutrition and allergens
- **Reservations**: Book tables with date/time selection
- **Online Ordering**: Order for delivery or pickup
- **About**: Restaurant story and team information
- **Contact**: Contact form and restaurant information

### Admin-Only System
- Secure admin authentication (no public user accounts)
- Three-factor login (username, password, security code)
- Complete restaurant management dashboard
- Order and reservation management
- Customer database tracking
- Real-time analytics and reporting

### Admin Dashboard
- Overview with KPIs (revenue, bookings, occupancy)
- Booking management
- Menu and dish management
- Table management
- Staff management
- Reports and analytics

## Tech Stack

- **Frontend**: React 19, React Router DOM
- **HTTP Client**: Axios
- **Styling**: Custom CSS with responsive design
- **State Management**: React Context API
- **Authentication**: JWT (localStorage-based)

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository
```bash
git clone <repository-url>
cd luxurious-stor
```

2. Install dependencies
```bash
npm install
```

3. Start the development server
```bash
npm start
```

The app will open at [http://localhost:3000](http://localhost:3000)

### Available Scripts

- `npm start` - Run development server
- `npm build` - Build for production
- `npm test` - Run tests
- `npm eject` - Eject from Create React App

## Project Structure

```
src/
├── components/
│   └── Layout/
│       ├── Header.js
│       ├── Header.css
│       ├── Footer.js
│       └── Footer.css
├── context/
│   └── AuthContext.js
├── pages/
│   ├── Home.js
│   ├── Menu.js
│   ├── DishDetail.js
│   ├── Reservations.js
│   ├── Orders.js
│   ├── About.js
│   ├── Contact.js
│   ├── Auth/
│   │   ├── Login.js
│   │   └── Register.js
│   ├── User/
│   │   └── Dashboard.js
│   └── Admin/
│       └── Dashboard.js
├── App.js
├── App.css
└── index.js
```

## Mock Data

Currently, the app uses mock data for demonstration. To connect to a real backend:

1. Update API endpoints in each component
2. Replace mock authentication with real JWT handling
3. Implement proper error handling
4. Add loading states

## Authentication

**Admin Credentials:**
- URL: http://localhost:3000/admin/login
- Username: admin
- Password: Admin@2024!
- Security Code: 123456

**Note:** There are NO public user accounts. Only admins can log in to manage the restaurant.

## Next Steps

To build a production-ready application:

1. **Backend Development**
   - Set up Node.js/Express server
   - Implement PostgreSQL/MongoDB database
   - Create REST APIs for all features
   - Add JWT authentication
   - Integrate payment gateway (Stripe/PayPal)

2. **Enhanced Features**
   - Real-time booking availability
   - Email/SMS notifications
   - Payment processing
   - Image uploads
   - Multi-language support
   - Advanced search and filters

3. **Security**
   - HTTPS/TLS
   - Input validation
   - Rate limiting
   - CSRF protection
   - SQL injection prevention

4. **Deployment**
   - CI/CD pipeline
   - Docker containerization
   - Cloud hosting (AWS/Azure/GCP)
   - CDN for static assets
   - Database backups

## License

MIT

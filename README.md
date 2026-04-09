# 🍽️ UNIFOODS – One Platform for All Foods

A modern, full-stack food ordering web application built with React, Node.js, Express, MongoDB, and Tailwind CSS. Features smart food discovery, real-time ordering, user authentication, ratings & reviews, and gamification elements.

![UNIFOODS Preview](https://via.placeholder.com/800x400/FFA500/FFFFFF?text=UNIFOODS+Preview)

## ✨ Features

### 🍔 Smart Food Discovery
- Advanced search with filters (price, rating, cuisine)
- Trending dishes section
- AI-powered "What Should I Eat?" recommendation
- Dynamic menu based on time (breakfast/lunch/dinner)

### 🛒 Food Ordering System
- Intuitive add-to-cart functionality
- Quantity management
- Comprehensive order summary
- Secure checkout process

### 👤 User Authentication
- Secure signup/login with JWT
- User profile management
- Order history tracking

### ⭐ Ratings & Reviews
- Star-based rating system
- Detailed review comments
- Aggregated food ratings

### 📦 Real-Time Order Tracking
- Live order status updates (Preparing → Out for delivery → Delivered)
- Simulated real-time tracking

### 🎮 Gamification
- Reward points for orders
- Badge system for achievements
- Discount unlocks

## 🛠 Tech Stack

### Frontend
- **React 19** with Vite
- **Tailwind CSS** for styling
- **Framer Motion** for animations
- **React Router** for navigation
- **Axios** for API calls

### Backend
- **Node.js** with Express
- **MongoDB** with Mongoose
- **JWT** for authentication
- **bcryptjs** for password hashing
- **CORS** for cross-origin requests

### Other
- **Stripe/Razorpay** integration ready
- **ESLint** for code quality

## 🚀 Quick Start

### Prerequisites
- Node.js (v18+)
- MongoDB (local or Atlas)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/unifoods.git
   cd unifoods
   ```

2. **Backend Setup**
   ```bash
   cd unifoods-backend
   npm install
   ```

   Create `.env` file:
   ```env
   MONGO_URI=mongodb://localhost:27017/unifoods
   JWT_SECRET=your_super_secret_jwt_key_here
   STRIPE_SECRET_KEY=your_stripe_secret_key
   PORT=5000
   ```

   Start backend:
   ```bash
   npm run dev  # or node server.js
   ```

3. **Frontend Setup**
   ```bash
   cd ../unifoods-app
   npm install
   npm run dev
   ```

4. **Seed Database (Optional)**
   ```bash
   cd ../unifoods-backend
   node seed.js
   ```

### Access the Application
- Frontend: http://localhost:5174
- Backend API: http://localhost:5000

## 📁 Project Structure

```
unifoods/
├── unifoods-app/          # React Frontend
│   ├── src/
│   │   ├── components/    # Reusable UI components
│   │   ├── pages/         # Page components
│   │   ├── context/       # React Context providers
│   │   └── assets/        # Static assets
│   ├── public/            # Public files
│   └── package.json
├── unifoods-backend/      # Node.js Backend
│   ├── models/            # MongoDB schemas
│   ├── routes/            # API routes
│   ├── server.js          # Main server file
│   ├── seed.js            # Database seeder
│   └── package.json
└── README.md
```

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login

### Food Management
- `GET /api/food` - Get all foods
- `GET /api/food/trending` - Get trending foods
- `GET /api/food/category/:category` - Get foods by category
- `POST /api/food` - Add new food (admin)

### Orders
- `POST /api/orders` - Create new order (auth required)
- `GET /api/orders` - Get user orders (auth required)
- `PUT /api/orders/:id/status` - Update order status

### Reviews
- `GET /api/reviews/:foodId` - Get reviews for food
- `POST /api/reviews` - Add review (auth required)

## 🗄 Database Schema

### User
```javascript
{
  name: String,
  email: String (unique),
  password: String (hashed),
  phone: String,
  address: String,
  points: Number (default: 0),
  badges: [String],
  createdAt: Date
}
```

### Food
```javascript
{
  name: String,
  description: String,
  price: Number,
  category: String,
  cuisine: String,
  image: String,
  rating: Number (default: 0),
  reviews: [{ type: ObjectId, ref: 'Review' }],
  isTrending: Boolean (default: false),
  createdAt: Date
}
```

### Order
```javascript
{
  user: { type: ObjectId, ref: 'User' },
  items: [{
    food: { type: ObjectId, ref: 'Food' },
    quantity: Number,
    price: Number
  }],
  totalAmount: Number,
  status: String (enum: ['Preparing', 'Out for delivery', 'Delivered']),
  paymentStatus: String (enum: ['Pending', 'Paid']),
  address: String,
  createdAt: Date
}
```

### Review
```javascript
{
  user: { type: ObjectId, ref: 'User' },
  food: { type: ObjectId, ref: 'Food' },
  rating: Number (1-5),
  comment: String,
  createdAt: Date
}
```

## 🎨 UI/UX Design Guidelines

- **Color Palette**: Warm food-themed colors (orange, red, yellow gradients)
- **Typography**: Clean, modern fonts with proper hierarchy
- **Layout**: Card-based design with smooth animations
- **Responsiveness**: Mobile-first approach
- **Interactions**: Hover effects and micro-animations

## 🚀 Deployment

### Frontend (Netlify/Vercel)
```bash
npm run build
# Deploy dist/ folder to Netlify or Vercel
```

### Backend (Render/Heroku)
```bash
# Set environment variables in hosting platform
# Deploy from unifoods-backend/ directory
```

### Database (MongoDB Atlas)
- Create cluster on MongoDB Atlas
- Update `MONGO_URI` in environment variables

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Food images from Unsplash
- Icons from various free icon libraries
- Inspiration from modern food delivery platforms

## 📞 Support

For support, email support@unifoods.com or join our Discord community.

---

Made with ❤️ for food lovers everywhere
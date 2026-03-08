# 💰 AI Finance Dashboard Backend

An advanced **Node.js + Express backend** for a Personal Finance Dashboard that helps users track expenses, investments, liabilities, and budgets while providing **AI-powered financial insights using Google Gemini API**.

This project demonstrates **production-ready backend architecture**, including authentication, rate limiting, pagination, filtering, and API documentation.

---

# 🚀 Features

### 🔐 Authentication
- User Registration
- Secure Login with JWT
- Password hashing with bcrypt
- Protected API routes

### 💸 Expense Management
- Add, update, delete expenses
- Categorize expenses
- Monthly expense tracking
- Pagination & filtering

### 📈 Investments
- Track investment portfolio
- Monitor performance
- Manage multiple investment types

### 🧾 Liabilities
- Track debts and liabilities
- Manage loan payments

### 🎯 Budget Planning
- Set monthly budgets
- Track spending vs budget

### 🤖 AI Financial Insights
- Integrated **Google Gemini API**
- AI-generated financial advice
- Spending analysis

### 📊 Reports
- Monthly summaries
- Financial analytics
- Expense breakdowns

### 📚 API Documentation
- Interactive API documentation using **Swagger**

### ⚡ Performance & Security
- Rate limiting (prevent brute force)
- Centralized error handling
- Logging with Winston
- Input validation with Joi

---

# 🏗 Tech Stack

Backend:
- Node.js
- Express.js

Database:
- MongoDB
- Mongoose

Authentication:
- JWT
- bcrypt

Security:
- Helmet
- CORS
- Rate limiting

Documentation:
- Swagger

AI Integration:
- Google Gemini API

---

# 📂 Project Structure
- backend/
- controllers/
- models/
- routes/
- middleware/
- validators/
- utils/
- config/
- server.js


---

# ⚙️ Installation

Clone the repository
- git clone https://github.com/dheerajha/ai-finance-dashboard.git

# Navigate to project
- cd backend

# Install dependencies
- npm install

# Create `.env` file
- PORT=5000
- MONGO_URI=your_mongodb_uri
- JWT_SECRET=your_secret
- GEMINI_API_KEY=your_api_key

# Run development server
- npm run dev


---

# 📑 API Documentation

Swagger documentation available at:

- /api-docs

# Example:
- http://localhost:5000/api-docs


---

# 🔒 Security Features

- Password hashing
- JWT authentication
- API rate limiting
- Secure headers with Helmet
- Input validation

---

# 📦 Deployment

Recommended platforms:

- Render
- Railway
- AWS
- DigitalOcean

Environment variables must be configured in the hosting platform.

---

# 🧪 Testing API

You can test APIs using:

- Postman
- Thunder Client
- Swagger UI

---

# 📌 Future Improvements

- Frontend dashboard (React / Next.js)
- Data visualization with charts
- Notification system
- Advanced financial forecasting

---

# 👨‍💻 Author

Developed as a **Full Stack Finance Dashboard Project** demonstrating backend architecture and AI integration.

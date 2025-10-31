# 📝 Student Feedback Manager

A full-stack web application for collecting and managing student feedback. This project demonstrates how to build a complete CRUD application using **MongoDB**, **Express.js**, **Node.js**, and vanilla **JavaScript**.

![Student Feedback Manager](https://img.shields.io/badge/Version-1.0.0-blue)
![License](https://img.shields.io/badge/License-ISC-green)

## 🎯 Project Overview

The **Student Feedback Manager** allows users to:
- Submit feedback with their name, rating (1-5 stars), and comments
- View all submitted feedback in a beautiful, organized interface
- See statistics like total feedback count and average rating
- Experience real-time data storage and retrieval with MongoDB

## 🧱 Application Architecture

```
Frontend (HTML/CSS/JS)
        ↓
    HTTP Requests
        ↓
Express.js Backend (REST API)
        ↓
    Mongoose ODM
        ↓
  MongoDB Database
```

### Data Flow:

**Submitting Feedback:**
1. User fills out the form on the frontend
2. Frontend sends POST request to `/api/feedback`
3. Express.js backend receives and validates the data
4. Mongoose saves the data to MongoDB
5. Backend sends success response

**Displaying Feedback:**
1. User visits the "All Feedback" page
2. Frontend sends GET request to `/api/feedback`
3. Backend fetches all feedback using Mongoose
4. Backend sends feedback data to frontend
5. Frontend dynamically displays the feedback

## 📁 Project Structure

```
student-feedback-manager/
├── config/
│   └── database.js          # MongoDB connection setup
├── models/
│   └── Feedback.js          # Mongoose schema and model
├── public/
│   ├── index.html           # Feedback submission form
│   ├── feedback.html        # Display all feedback
│   ├── form.js              # Frontend logic for form
│   ├── feedback.js          # Frontend logic for display
│   └── styles.css           # Shared styling
├── .env                     # Environment variables (not in git)
├── .env.example             # Example environment variables
├── .gitignore               # Git ignore file
├── package.json             # Project dependencies
├── server.js                # Express.js server
└── README.md                # This file
```

## 🚀 Getting Started

### Prerequisites

- **Node.js** (v14 or higher)
- **MongoDB** (local installation or MongoDB Atlas account)
- **npm** or **yarn**

### Installation

1. **Clone or download this project**
   ```bash
   cd student-feedback-manager
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up MongoDB**

   **Option A: Local MongoDB**
   - Install MongoDB on your machine
   - Start MongoDB service:
     ```bash
     # On Linux/Mac
     sudo systemctl start mongod
     
     # Or
     mongod
     ```

   **Option B: MongoDB Atlas (Cloud)**
   - Create a free account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
   - Create a new cluster
   - Get your connection string

4. **Configure environment variables**
   
   Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` and update the MongoDB connection string:
   ```
   # For local MongoDB:
   MONGODB_URI=mongodb://localhost:27017/student-feedback
   
   # For MongoDB Atlas:
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/student-feedback
   
   PORT=3000
   ```

5. **Start the application**
   ```bash
   npm start
   ```
   
   Or for development with auto-restart:
   ```bash
   npm run dev
   ```

6. **Open your browser**
   - Feedback Form: http://localhost:3000/
   - View Feedback: http://localhost:3000/feedback.html

## 🎓 Learning Objectives

This project teaches you essential database and backend concepts:

| Feature | Concept | Why It's Important |
|---------|---------|-------------------|
| Database Connection | `mongoose.connect()` | Establishes link between app and database |
| Data Structure | `mongoose.Schema()` & `mongoose.model()` | Defines blueprint for your data |
| Saving Data | `new Model()` & `instance.save()` | Creates and stores new documents |
| Retrieving Data | `Model.find()` | Fetches documents from database |
| Security | `.env` file | Protects sensitive credentials |
| JSON Parsing | `express.json()` | Reads data from frontend requests |

## 🔧 API Endpoints

### POST /api/feedback
Submit new feedback

**Request Body:**
```json
{
  "name": "John Doe",
  "rating": 5,
  "comment": "Great learning experience!"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Feedback submitted successfully!",
  "data": {
    "_id": "...",
    "name": "John Doe",
    "rating": 5,
    "comment": "Great learning experience!",
    "createdAt": "2025-10-31T..."
  }
}
```

### GET /api/feedback
Retrieve all feedback

**Response:**
```json
{
  "success": true,
  "count": 10,
  "data": [...]
}
```

### GET /api/feedback/stats
Get feedback statistics

**Response:**
```json
{
  "success": true,
  "data": {
    "totalFeedback": 10,
    "averageRating": 4.5
  }
}
```

## 🎨 Features

- ✅ Interactive star rating system
- ✅ Real-time character counter
- ✅ Form validation
- ✅ Responsive design (mobile-friendly)
- ✅ Beautiful gradient UI
- ✅ Loading indicators
- ✅ Error handling
- ✅ Success/error messages
- ✅ Statistics dashboard
- ✅ Relative timestamps ("2 hours ago")
- ✅ Auto-refresh functionality

## 🛠️ Technologies Used

**Backend:**
- Node.js
- Express.js
- Mongoose (MongoDB ODM)
- dotenv (environment variables)
- CORS (Cross-Origin Resource Sharing)

**Frontend:**
- HTML5
- CSS3 (with CSS Variables & Flexbox/Grid)
- Vanilla JavaScript (ES6+)
- Fetch API

**Database:**
- MongoDB

## 📚 Key Concepts Demonstrated

1. **Full-Stack Development**: Frontend + Backend + Database integration
2. **RESTful API Design**: Proper HTTP methods and status codes
3. **Database Operations**: Create (POST) and Read (GET) operations
4. **Schema Validation**: Data validation with Mongoose
5. **Error Handling**: Try-catch blocks and proper error responses
6. **Environment Variables**: Secure configuration management
7. **Static File Serving**: Express static middleware
8. **Async/Await**: Modern JavaScript async patterns
9. **DOM Manipulation**: Dynamic content rendering
10. **Responsive Design**: Mobile-first CSS approach

## 🐛 Troubleshooting

**MongoDB Connection Error:**
- Make sure MongoDB is running
- Check your connection string in `.env`
- Verify network access (for Atlas, whitelist your IP)

**Port Already in Use:**
- Change the PORT in `.env` file
- Or stop the process using port 3000

**CORS Error:**
- Make sure the backend server is running
- Check that CORS is enabled in `server.js`

## 🎯 Future Enhancements

Want to extend this project? Try adding:
- ✨ Update and Delete functionality (PUT/DELETE endpoints)
- ✨ Pagination for large datasets
- ✨ Search and filter feedback
- ✨ User authentication
- ✨ File upload (profile pictures)
- ✨ Data visualization (charts)
- ✨ Export feedback to CSV/PDF
- ✨ Email notifications

## 📝 License

ISC License - feel free to use this project for learning!

## 🤝 Contributing

This is a learning project. Feel free to fork and experiment!

## 📧 Contact

For questions or feedback about this project, feel free to reach out!

---

**Happy Coding! 🚀**

Built with ❤️ for learning MongoDB, Express, and full-stack development.

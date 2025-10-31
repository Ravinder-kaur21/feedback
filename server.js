// Load environment variables from .env file
require('dotenv').config();

const express = require('express');
const cors = require('cors');
const connectDB = require('./config/database');
const Feedback = require('./models/Feedback');

// Initialize Express app
const app = express();
const PORT = process.env.PORT || 3000;

// Connect to MongoDB
connectDB();

// ========== MIDDLEWARE ==========

// CORS - Allow frontend to communicate with backend
app.use(cors());

// Parse JSON request bodies
// This middleware is crucial for reading data sent from the frontend
app.use(express.json());

// Serve static files (HTML, CSS, JS) from the 'public' folder
app.use(express.static('public'));

// ========== ROUTES ==========

/**
 * POST /api/feedback
 * Route to submit new feedback
 * This receives data from the frontend form and saves it to MongoDB
 */
app.post('/api/feedback', async (req, res) => {
  try {
    // Extract data from request body
    const { name, rating, comment } = req.body;

    // Validate required fields
    if (!name || !rating || !comment) {
      return res.status(400).json({ 
        success: false,
        message: 'Please provide name, rating, and comment' 
      });
    }

    // Create a new Feedback instance
    const newFeedback = new Feedback({
      name,
      rating,
      comment
    });

    // Save to database
    await newFeedback.save();

    // Send success response
    res.status(201).json({
      success: true,
      message: 'Feedback submitted successfully!',
      data: newFeedback
    });

  } catch (error) {
    console.error('Error saving feedback:', error);
    res.status(500).json({
      success: false,
      message: 'Error saving feedback',
      error: error.message
    });
  }
});

/**
 * GET /api/feedback
 * Route to retrieve all feedback
 * This fetches all feedback from MongoDB and sends it to the frontend
 */
app.get('/api/feedback', async (req, res) => {
  try {
    // Fetch all feedback from database, sorted by most recent first
    const allFeedback = await Feedback.find().sort({ createdAt: -1 });

    // Send success response with feedback data
    res.status(200).json({
      success: true,
      count: allFeedback.length,
      data: allFeedback
    });

  } catch (error) {
    console.error('Error fetching feedback:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching feedback',
      error: error.message
    });
  }
});

/**
 * GET /api/feedback/stats
 * Route to get feedback statistics
 * Optional: Provides insights like average rating
 */
app.get('/api/feedback/stats', async (req, res) => {
  try {
    const allFeedback = await Feedback.find();
    
    if (allFeedback.length === 0) {
      return res.status(200).json({
        success: true,
        data: {
          totalFeedback: 0,
          averageRating: 0
        }
      });
    }

    // Calculate average rating
    const totalRating = allFeedback.reduce((sum, feedback) => sum + feedback.rating, 0);
    const averageRating = (totalRating / allFeedback.length).toFixed(2);

    res.status(200).json({
      success: true,
      data: {
        totalFeedback: allFeedback.length,
        averageRating: parseFloat(averageRating)
      }
    });

  } catch (error) {
    console.error('Error fetching stats:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching statistics',
      error: error.message
    });
  }
});

// ========== START SERVER ==========

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`📝 Feedback Form: http://localhost:${PORT}/`);
  console.log(`📊 View Feedback: http://localhost:${PORT}/feedback.html`);
});

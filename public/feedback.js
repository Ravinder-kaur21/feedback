// API endpoints
const API_URL = 'http://localhost:3000/api/feedback';
const STATS_URL = 'http://localhost:3000/api/feedback/stats';

// Get DOM elements
const feedbackContainer = document.getElementById('feedbackContainer');
const loadingDiv = document.getElementById('loading');
const emptyState = document.getElementById('emptyState');
const refreshBtn = document.getElementById('refreshBtn');
const totalFeedbackEl = document.getElementById('totalFeedback');
const averageRatingEl = document.getElementById('averageRating');

// Add smooth page load animation
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease-in';
        document.body.style.opacity = '1';
    }, 100);
});

// ========== INITIALIZE ==========

// Load feedback when page loads
document.addEventListener('DOMContentLoaded', () => {
    loadFeedback();
    loadStats();
});

// Refresh button click handler
refreshBtn.addEventListener('click', () => {
    // Add rotation animation
    refreshBtn.style.transform = 'rotate(360deg)';
    refreshBtn.style.transition = 'transform 0.5s ease';
    
    setTimeout(() => {
        refreshBtn.style.transform = '';
    }, 500);
    
    loadFeedback();
    loadStats();
});

// ========== FETCH FEEDBACK ==========

/**
 * Fetch all feedback from the backend and display it
 */
async function loadFeedback() {
    try {
        // Show loading indicator
        loadingDiv.style.display = 'block';
        feedbackContainer.innerHTML = '';
        emptyState.style.display = 'none';
        
        // Fetch feedback from backend
        const response = await fetch(API_URL);
        const result = await response.json();
        
        // Hide loading indicator
        loadingDiv.style.display = 'none';
        
        if (result.success && result.data.length > 0) {
            // Display feedback items
            displayFeedback(result.data);
        } else {
            // Show empty state
            emptyState.style.display = 'block';
        }
    } catch (error) {
        console.error('Error loading feedback:', error);
        loadingDiv.style.display = 'none';
        feedbackContainer.innerHTML = `
            <div class="error-message">
                ❌ Failed to load feedback. Please make sure the server is running.
                <button class="btn btn-secondary" onclick="loadFeedback()">Try Again</button>
            </div>
        `;
    }
}

/**
 * Fetch statistics from the backend
 */
async function loadStats() {
    try {
        const response = await fetch(STATS_URL);
        const result = await response.json();
        
        if (result.success) {
            // Animate count up
            animateValue(totalFeedbackEl, 0, result.data.totalFeedback, 1000);
            animateValue(averageRatingEl, 0, result.data.averageRating, 1000, true);
            
            // Add star icon for average rating
            setTimeout(() => {
                if (result.data.averageRating > 0) {
                    averageRatingEl.innerHTML = `${result.data.averageRating.toFixed(1)} ★`;
                }
            }, 1000);
        }
    } catch (error) {
        console.error('Error loading stats:', error);
    }
}

/**
 * Animate number counting up
 */
function animateValue(element, start, end, duration, isDecimal = false) {
    const range = end - start;
    const increment = range / (duration / 16);
    let current = start;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= end) {
            current = end;
            clearInterval(timer);
        }
        element.textContent = isDecimal ? current.toFixed(1) : Math.floor(current);
    }, 16);
}

// ========== DISPLAY FEEDBACK ==========

/**
 * Display feedback items on the page
 * @param {Array} feedbackList - Array of feedback objects from the database
 */
function displayFeedback(feedbackList) {
    feedbackContainer.innerHTML = '';
    
    feedbackList.forEach((feedback, index) => {
        const feedbackCard = createFeedbackCard(feedback);
        // Stagger animation for each card
        feedbackCard.style.opacity = '0';
        feedbackCard.style.transform = 'translateY(20px)';
        feedbackContainer.appendChild(feedbackCard);
        
        setTimeout(() => {
            feedbackCard.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
            feedbackCard.style.opacity = '1';
            feedbackCard.style.transform = 'translateY(0)';
        }, index * 100);
    });
}

/**
 * Create a feedback card element
 * @param {Object} feedback - Feedback object
 * @returns {HTMLElement} - Feedback card element
 */
function createFeedbackCard(feedback) {
    const card = document.createElement('div');
    card.className = 'feedback-item';
    
    // Generate star rating display
    const stars = generateStars(feedback.rating);
    
    // Format date
    const date = new Date(feedback.createdAt);
    const formattedDate = formatDate(date);
    
    // Create card HTML
    card.innerHTML = `
        <div class="feedback-header-item">
            <div class="feedback-author">
                <div class="avatar">${feedback.name.charAt(0).toUpperCase()}</div>
                <div>
                    <h3>${escapeHtml(feedback.name)}</h3>
                    <p class="feedback-date">${formattedDate}</p>
                </div>
            </div>
            <div class="feedback-rating">
                <div class="stars">${stars}</div>
                <span class="rating-number">${feedback.rating}/5</span>
            </div>
        </div>
        <div class="feedback-comment">
            <p>${escapeHtml(feedback.comment)}</p>
        </div>
    `;
    
    return card;
}

// ========== HELPER FUNCTIONS ==========

/**
 * Generate star rating display
 * @param {number} rating - Rating value (1-5)
 * @returns {string} - HTML string with stars
 */
function generateStars(rating) {
    let stars = '';
    for (let i = 1; i <= 5; i++) {
        if (i <= rating) {
            stars += '<span class="star filled">★</span>';
        } else {
            stars += '<span class="star">☆</span>';
        }
    }
    return stars;
}

/**
 * Format date to readable string
 * @param {Date} date - Date object
 * @returns {string} - Formatted date string
 */
function formatDate(date) {
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);
    
    if (diffMins < 1) {
        return 'Just now';
    } else if (diffMins < 60) {
        return `${diffMins} minute${diffMins > 1 ? 's' : ''} ago`;
    } else if (diffHours < 24) {
        return `${diffHours} hour${diffHours > 1 ? 's' : ''} ago`;
    } else if (diffDays < 7) {
        return `${diffDays} day${diffDays > 1 ? 's' : ''} ago`;
    } else {
        return date.toLocaleDateString('en-US', { 
            year: 'numeric', 
            month: 'short', 
            day: 'numeric' 
        });
    }
}

/**
 * Escape HTML to prevent XSS attacks
 * @param {string} text - Text to escape
 * @returns {string} - Escaped text
 */
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

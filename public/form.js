// API endpoint
const API_URL = 'http://localhost:3000/api/feedback';

// Get DOM elements
const feedbackForm = document.getElementById('feedbackForm');
const nameInput = document.getElementById('name');
const ratingInput = document.getElementById('rating');
const commentInput = document.getElementById('comment');
const submitBtn = document.getElementById('submitBtn');
const messageDiv = document.getElementById('message');
const charCount = document.getElementById('charCount');
const ratingText = document.getElementById('ratingText');
const stars = document.querySelectorAll('.star');

// Initialize
let selectedRating = 0;

// Add smooth page load animation
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease-in';
        document.body.style.opacity = '1';
    }, 100);
});

// ========== STAR RATING FUNCTIONALITY ==========

// Handle star hover
stars.forEach(star => {
    star.addEventListener('mouseenter', function() {
        const rating = parseInt(this.dataset.rating);
        highlightStars(rating);
        updateRatingText(rating);
    });
});

// Handle star click
stars.forEach(star => {
    star.addEventListener('click', function() {
        selectedRating = parseInt(this.dataset.rating);
        ratingInput.value = selectedRating;
        highlightStars(selectedRating);
        updateRatingText(selectedRating);
        
        // Add celebratory animation
        this.style.transform = 'scale(1.5) rotate(15deg)';
        setTimeout(() => {
            this.style.transform = '';
        }, 300);
    });
});

// Reset stars on mouse leave (only if no rating selected)
document.getElementById('starRating').addEventListener('mouseleave', function() {
    if (selectedRating === 0) {
        highlightStars(0);
    } else {
        highlightStars(selectedRating);
    }
});

// Highlight stars up to the given rating
function highlightStars(rating) {
    stars.forEach((star, index) => {
        if (index < rating) {
            star.textContent = '★';
            star.classList.add('active');
        } else {
            star.textContent = '☆';
            star.classList.remove('active');
        }
    });
}

// Update rating text
function updateRatingText(rating) {
    const ratingTexts = {
        1: '😞 Poor',
        2: '😕 Fair',
        3: '🙂 Good',
        4: '😊 Very Good',
        5: '🤩 Excellent'
    };
    ratingText.textContent = ratingTexts[rating] || 'Select a rating';
    ratingText.style.color = rating > 0 ? '#10b981' : '#6b7280';
    
    // Add pulse animation
    if (rating > 0) {
        ratingText.style.animation = 'pulse 0.5s ease-out';
        setTimeout(() => {
            ratingText.style.animation = '';
        }, 500);
    }
}

// Add pulse animation keyframes dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes pulse {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.1); }
    }
`;
document.head.appendChild(style);

// ========== CHARACTER COUNTER ==========

commentInput.addEventListener('input', function() {
    const count = this.value.length;
    charCount.textContent = count;
    
    // Change color when approaching limit
    if (count > 900) {
        charCount.style.color = '#ef4444';
        charCount.parentElement.style.fontWeight = '700';
    } else if (count > 700) {
        charCount.style.color = '#f59e0b';
        charCount.parentElement.style.fontWeight = '600';
    } else {
        charCount.style.color = '#6b7280';
        charCount.parentElement.style.fontWeight = '500';
    }
    
    // Add shake animation if at limit
    if (count >= 1000) {
        this.style.animation = 'shake 0.5s';
        setTimeout(() => {
            this.style.animation = '';
        }, 500);
    }
});

// Add shake animation
const shakeStyle = document.createElement('style');
shakeStyle.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-5px); }
        75% { transform: translateX(5px); }
    }
`;
document.head.appendChild(shakeStyle);

// Add real-time validation
nameInput.addEventListener('input', function() {
    if (this.value.trim().length > 0) {
        this.style.borderColor = '#10b981';
    } else {
        this.style.borderColor = '';
    }
});

// ========== FORM SUBMISSION ==========

feedbackForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    // Validate rating
    if (selectedRating === 0) {
        showMessage('Please select a rating', 'error');
        return;
    }
    
    // Get form data
    const feedbackData = {
        name: nameInput.value.trim(),
        rating: selectedRating,
        comment: commentInput.value.trim()
    };
    
    // Validate data
    if (!feedbackData.name || !feedbackData.comment) {
        showMessage('Please fill in all fields', 'error');
        return;
    }
    
    // Disable submit button
    submitBtn.disabled = true;
    submitBtn.textContent = 'Submitting...';
    
    try {
        // Send POST request to backend
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(feedbackData)
        });
        
        const result = await response.json();
        
        if (result.success) {
            // Show success message
            showMessage('Thank you! Your feedback has been submitted successfully! 🎉', 'success');
            
            // Reset form
            feedbackForm.reset();
            selectedRating = 0;
            highlightStars(0);
            updateRatingText(0);
            charCount.textContent = '0';
            
            // Redirect to feedback page after 2 seconds
            setTimeout(() => {
                window.location.href = '/feedback.html';
            }, 2000);
        } else {
            showMessage(result.message || 'Error submitting feedback', 'error');
        }
    } catch (error) {
        console.error('Error:', error);
        showMessage('Failed to submit feedback. Please make sure the server is running.', 'error');
    } finally {
        // Re-enable submit button
        submitBtn.disabled = false;
        submitBtn.textContent = 'Submit Feedback';
    }
});

// ========== HELPER FUNCTIONS ==========

/**
 * Display a message to the user
 * @param {string} text - Message text
 * @param {string} type - 'success' or 'error'
 */
function showMessage(text, type) {
    messageDiv.textContent = text;
    messageDiv.className = `message ${type}`;
    messageDiv.style.display = 'block';
    
    // Auto-hide after 5 seconds (except for success messages)
    if (type === 'error') {
        setTimeout(() => {
            messageDiv.style.display = 'none';
        }, 5000);
    }
}

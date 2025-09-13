// Grandma's Fantastic Art Gallery - JavaScript with Extra Corny Features!

// Shopping cart functionality
let cart = [];
let cartTotal = 0;

// Add to cart function with corny animations
function addToCart(itemName, price) {
    // Add corny sound effect (visual feedback since we can't play audio)
    showNotification(`Added "${itemName}" to cart! 🛒`, 'success');
    
    // Add item to cart
    const existingItem = cart.find(item => item.name === itemName);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            name: itemName,
            price: price,
            quantity: 1
        });
    }
    
    // Update cart total
    cartTotal += price;
    updateCartDisplay();
    
    // Add corny animation to the button
    const button = event.target;
    button.style.transform = 'scale(1.2) rotate(10deg)';
    button.style.background = 'linear-gradient(45deg, #ff00ff, #00ffff)';
    button.innerHTML = 'Added! 🎉';
    
    setTimeout(() => {
        button.style.transform = 'scale(1) rotate(0deg)';
        button.style.background = 'linear-gradient(45deg, #00b894, #00cec9)';
        button.innerHTML = 'Add to Cart! 🛒';
    }, 1000);
}

// Update cart display
function updateCartDisplay() {
    const cartCount = document.getElementById('cart-count');
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    
    // Add corny animation to cart count
    cartCount.style.transform = 'scale(1.5)';
    cartCount.style.color = '#ff00ff';
    setTimeout(() => {
        cartCount.style.transform = 'scale(1)';
        cartCount.style.color = '#fff';
    }, 300);
}

// Show cart modal
function showCart() {
    const modal = document.getElementById('cart-modal');
    modal.style.display = 'block';
    updateCartModal();
}

// Close cart modal
function closeCart() {
    const modal = document.getElementById('cart-modal');
    modal.style.display = 'none';
}

// Update cart modal content
function updateCartModal() {
    const cartItems = document.getElementById('cart-items');
    const cartTotalElement = document.getElementById('cart-total');
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<p style="text-align: center; font-size: 1.2em; color: #ff00ff;">Your cart is empty! Add some beautiful art! 🎨</p>';
    } else {
        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div>
                    <strong>${item.name}</strong><br>
                    <small>$${item.price.toFixed(2)} each</small>
                </div>
                <div>
                    <span>Qty: ${item.quantity}</span>
                    <button onclick="removeFromCart('${item.name}')" style="margin-left: 10px; background: #ff6b6b; color: white; border: 2px solid #000; padding: 5px 10px; border-radius: 15px; cursor: pointer;">Remove</button>
                </div>
            </div>
        `).join('');
    }
    
    cartTotalElement.textContent = cartTotal.toFixed(2);
}

// Remove item from cart
function removeFromCart(itemName) {
    const itemIndex = cart.findIndex(item => item.name === itemName);
    if (itemIndex !== -1) {
        const item = cart[itemIndex];
        cartTotal -= item.price * item.quantity;
        cart.splice(itemIndex, 1);
        updateCartDisplay();
        updateCartModal();
        showNotification(`Removed "${itemName}" from cart! 👋`, 'info');
    }
}

// Checkout function with corny confirmation
function checkout() {
    if (cart.length === 0) {
        showNotification('Your cart is empty! Add some art first! 🛒', 'warning');
        return;
    }
    
    // Show corny checkout animation
    showNotification('Processing your order... Please wait! ⏳', 'info');
    
    setTimeout(() => {
        showNotification('Order placed successfully! Grandma will ship your art with love! 💕', 'success');
        
        // Clear cart
        cart = [];
        cartTotal = 0;
        updateCartDisplay();
        updateCartModal();
        closeCart();
        
        // Show corny thank you message
        setTimeout(() => {
            alert('Thank you for your purchase! Grandma is so happy! She\'s already started painting more art for you! 🎨💕');
        }, 1000);
    }, 2000);
}

// Show notification with corny styling
function showNotification(message, type) {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => notification.remove());
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    
    // Style based on type
    const colors = {
        success: 'linear-gradient(45deg, #00b894, #00cec9)',
        error: 'linear-gradient(45deg, #ff6b6b, #ff7675)',
        warning: 'linear-gradient(45deg, #fdcb6e, #e17055)',
        info: 'linear-gradient(45deg, #74b9ff, #0984e3)'
    };
    
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${colors[type] || colors.info};
        color: white;
        padding: 15px 25px;
        border-radius: 25px;
        border: 3px solid #000;
        font-weight: bold;
        font-size: 1.1em;
        text-shadow: 2px 2px 0px #000;
        box-shadow: 0 5px 15px rgba(0,0,0,0.3);
        z-index: 1001;
        animation: slideIn 0.5s ease-out;
        max-width: 300px;
        word-wrap: break-word;
    `;
    
    // Add slide-in animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        @keyframes slideOut {
            from { transform: translateX(0); opacity: 1; }
            to { transform: translateX(100%); opacity: 0; }
        }
    `;
    document.head.appendChild(style);
    
    document.body.appendChild(notification);
    
    // Auto-remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.5s ease-in';
        setTimeout(() => {
            notification.remove();
        }, 500);
    }, 3000);
}

// Smooth scroll to gallery
function scrollToGallery() {
    document.getElementById('gallery').scrollIntoView({
        behavior: 'smooth',
        block: 'start'
    });
}

// Add corny hover effects to art cards
document.addEventListener('DOMContentLoaded', function() {
    // Add click handlers to nav links
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            if (this.getAttribute('href') === '#cart') {
                e.preventDefault();
                showCart();
            }
        });
    });
    
    // Add corny hover effects to art cards
    const artCards = document.querySelectorAll('.art-card');
    artCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'rotate(0deg) scale(1.05)';
            this.style.boxShadow = '0 0 30px #ff00ff';
        });
        
        card.addEventListener('mouseleave', function() {
            const isEven = Array.from(artCards).indexOf(this) % 2 === 1;
            this.style.transform = isEven ? 'rotate(1deg) scale(1)' : 'rotate(-1deg) scale(1)';
            this.style.boxShadow = '0 10px 30px rgba(0,0,0,0.3)';
        });
    });
    
    // Add corny click effects to buttons
    const buttons = document.querySelectorAll('button');
    buttons.forEach(button => {
        button.addEventListener('click', function() {
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
        });
    });
    
    // Add corny typing effect to hero text
    const heroText = document.querySelector('.hero-text');
    if (heroText) {
        const originalText = heroText.textContent;
        heroText.textContent = '';
        let i = 0;
        const typeWriter = () => {
            if (i < originalText.length) {
                heroText.textContent += originalText.charAt(i);
                i++;
                setTimeout(typeWriter, 50);
            }
        };
        setTimeout(typeWriter, 1000);
    }
    
    // Add corny random animations
    setInterval(() => {
        const randomElements = document.querySelectorAll('.art-card, .nav-link, button');
        const randomElement = randomElements[Math.floor(Math.random() * randomElements.length)];
        
        if (randomElement && Math.random() < 0.1) { // 10% chance
            randomElement.style.animation = 'none';
            setTimeout(() => {
                randomElement.style.animation = 'bounce 0.5s ease-in-out';
            }, 10);
        }
    }, 3000);
    
    // Add corny cursor trail effect
    let mouseX = 0, mouseY = 0;
    let trail = [];
    
    document.addEventListener('mousemove', function(e) {
        mouseX = e.clientX;
        mouseY = e.clientY;
        
        // Create trail element
        const trailElement = document.createElement('div');
        trailElement.style.cssText = `
            position: fixed;
            left: ${mouseX}px;
            top: ${mouseY}px;
            width: 10px;
            height: 10px;
            background: #ff00ff;
            border-radius: 50%;
            pointer-events: none;
            z-index: 9999;
            animation: fadeOut 1s ease-out forwards;
        `;
        
        document.body.appendChild(trailElement);
        trail.push(trailElement);
        
        // Remove old trail elements
        if (trail.length > 10) {
            const oldElement = trail.shift();
            oldElement.remove();
        }
    });
    
    // Add fade out animation for trail
    const trailStyle = document.createElement('style');
    trailStyle.textContent = `
        @keyframes fadeOut {
            from { opacity: 1; transform: scale(1); }
            to { opacity: 0; transform: scale(0); }
        }
    `;
    document.head.appendChild(trailStyle);
    
    // Add corny welcome message
    setTimeout(() => {
        showNotification('Welcome to Grandma\'s Art Gallery! Don\'t forget to check out the sale! 🎨', 'info');
    }, 2000);
    
    // Add corny periodic messages
    setInterval(() => {
        const messages = [
            'Remember: All art comes with Grandma\'s love! 💕',
            'Don\'t forget to tell your friends about my gallery! 👥',
            'I\'m always painting new art for you! 🎨',
            'Thank you for visiting my gallery! 😊',
            'Each painting is made with love and cat hair! 🐱'
        ];
        const randomMessage = messages[Math.floor(Math.random() * messages.length)];
        showNotification(randomMessage, 'info');
    }, 30000); // Every 30 seconds
});

// Add corny keyboard shortcuts
document.addEventListener('keydown', function(e) {
    // Ctrl + G for gallery
    if (e.ctrlKey && e.key === 'g') {
        e.preventDefault();
        scrollToGallery();
        showNotification('Jumped to gallery! 🎨', 'info');
    }
    
    // Ctrl + C for cart
    if (e.ctrlKey && e.key === 'c') {
        e.preventDefault();
        showCart();
        showNotification('Opened cart! 🛒', 'info');
    }
    
    // Escape to close modal
    if (e.key === 'Escape') {
        closeCart();
    }
});

// Add corny page load effects
window.addEventListener('load', function() {
    // Add confetti effect on page load
    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.style.cssText = `
                position: fixed;
                left: ${Math.random() * window.innerWidth}px;
                top: -10px;
                width: 10px;
                height: 10px;
                background: ${['#ff00ff', '#00ffff', '#ffff00', '#ff6b6b'][Math.floor(Math.random() * 4)]};
                border-radius: 50%;
                pointer-events: none;
                z-index: 9999;
                animation: fall 3s linear forwards;
            `;
            document.body.appendChild(confetti);
            
            setTimeout(() => confetti.remove(), 3000);
        }, i * 50);
    }
    
    // Add fall animation for confetti
    const confettiStyle = document.createElement('style');
    confettiStyle.textContent = `
        @keyframes fall {
            to {
                transform: translateY(${window.innerHeight + 100}px) rotate(360deg);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(confettiStyle);
});

// Add corny resize effects
window.addEventListener('resize', function() {
    showNotification('Page resized! Everything still looks beautiful! 💕', 'info');
});

// Add corny scroll effects
let lastScrollTop = 0;
window.addEventListener('scroll', function() {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    if (scrollTop > lastScrollTop && scrollTop > 100) {
        // Scrolling down
        document.body.style.filter = 'hue-rotate(10deg)';
    } else {
        // Scrolling up
        document.body.style.filter = 'hue-rotate(0deg)';
    }
    
    lastScrollTop = scrollTop;
});

// Add corny click anywhere effects
document.addEventListener('click', function(e) {
    // Create ripple effect
    const ripple = document.createElement('div');
    ripple.style.cssText = `
        position: fixed;
        left: ${e.clientX - 25}px;
        top: ${e.clientY - 25}px;
        width: 50px;
        height: 50px;
        border: 3px solid #ff00ff;
        border-radius: 50%;
        pointer-events: none;
        z-index: 9999;
        animation: ripple 0.6s ease-out forwards;
    `;
    document.body.appendChild(ripple);
    
    setTimeout(() => ripple.remove(), 600);
    
    // Add ripple animation
    const rippleStyle = document.createElement('style');
    rippleStyle.textContent = `
        @keyframes ripple {
            from {
                transform: scale(0);
                opacity: 1;
            }
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(rippleStyle);
});

console.log('🎨 Grandma\'s Fantastic Art Gallery loaded successfully! 🎨');
console.log('💕 Thank you for visiting! Don\'t forget to buy some art! 💕');

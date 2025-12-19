
// Cart functionality
let cart = [];
let cartCount = 0;

// Get all Add to Cart buttons
const addToCartButtons = document.querySelectorAll('.btn-add-cart');
const cartCountElement = document.querySelector('.cart-count');

// Add click event to all Add to Cart buttons
addToCartButtons.forEach((button, index) => {
    button.addEventListener('click', function (e) {
        e.preventDefault();

        // Get product details
        const productCard = this.closest('.product-card');
        const productTitle = productCard.querySelector('.product-title').textContent;
        const productPrice = productCard.querySelector('.product-price').textContent;

        // Add to cart
        cart.push({
            title: productTitle,
            price: productPrice
        });

        // Update cart count
        cartCount++;
        cartCountElement.textContent = cartCount;

        // Add animation to button
        this.textContent = 'Added!';
        this.style.backgroundColor = 'var(--color-secondary)';

        // Reset button after 1 second
        setTimeout(() => {
            this.textContent = 'Add to Cart';
            this.style.backgroundColor = 'var(--color-primary)';
        }, 1000);

        // Log cart (in real app, this would save to backend)
        console.log('Cart:', cart);
    });
});

// Wishlist functionality
const wishlistButtons = document.querySelectorAll('.wishlist-btn');

wishlistButtons.forEach(button => {
    button.addEventListener('click', function () {
        // Toggle filled heart
        const svg = this.querySelector('svg');
        const path = svg.querySelector('path');

        if (path.getAttribute('fill') === 'currentColor') {
            path.setAttribute('fill', 'none');
            this.style.color = '';
        } else {
            path.setAttribute('fill', 'currentColor');
            this.style.color = 'var(--color-primary)';
        }
    });
});

// Filter tabs functionality
const filterTabs = document.querySelectorAll('.filter-tab');

filterTabs.forEach(tab => {
    tab.addEventListener('click', function () {
        // Remove active class from all tabs
        filterTabs.forEach(t => t.classList.remove('active'));

        // Add active class to clicked tab
        this.classList.add('active');

        // In a real app, this would filter the products
        console.log('Filter:', this.textContent);
    });
});

// Newsletter form submission
const newsletterForm = document.querySelector('.newsletter-form');

newsletterForm.addEventListener('submit', function (e) {
    e.preventDefault();

    const emailInput = this.querySelector('.newsletter-input');
    const email = emailInput.value;

    // Simple email validation
    if (email && email.includes('@')) {
        alert('Thank you for subscribing! 🎉');
        emailInput.value = '';
    } else {
        alert('Please enter a valid email address.');
    }
});

// Smooth scroll for navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

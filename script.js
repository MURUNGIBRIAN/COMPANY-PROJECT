// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
}));

// Smooth scrolling for navigation links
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

// Hero Section Buttons
document.getElementById('viewMenuBtn').addEventListener('click', () => {
    document.getElementById('menu').scrollIntoView({
        behavior: 'smooth'
    });
});

document.getElementById('findUsBtn').addEventListener('click', () => {
    document.getElementById('location').scrollIntoView({
        behavior: 'smooth'
    });
});

// Menu Data
const menuData = {
    coffee: [
        {
            name: "Espresso",
            price: "$3.50",
            description: "Rich and bold single shot of espresso",
            emoji: "☕"
        },
        {
            name: "Cappuccino",
            price: "$4.75",
            description: "Perfect blend of espresso, steamed milk, and foam",
            emoji: "🌰"
        },
        {
            name: "Latte",
            price: "$5.25",
            description: "Smooth espresso with steamed milk and light foam",
            emoji: "🥛"
        },
        {
            name: "Cold Brew",
            price: "$4.50",
            description: "Smooth cold brewed coffee served over ice",
            emoji: "❄"
        }
    ],
    tea: [
        {
            name: "English Breakfast",
            price: "$3.25",
            description: "Classic black tea with robust flavor",
            emoji: "🍂"
        },
        {
            name: "Green Tea",
            price: "$3.50",
            description: "Light and refreshing green tea leaves",
            emoji: "🍵"
        },
        {
            name: "Chamomile",
            price: "$3.75",
            description: "Soothing herbal tea perfect for relaxation",
            emoji: "🌼"
        }
    ],
    pastries: [
        {
            name: "Croissant",
            price: "$3.50",
            description: "Buttery, flaky French croissant",
            emoji: "🥐"
        },
        {
            name: "Blueberry Muffin",
            price: "$3.25",
            description: "Fresh baked muffin with wild blueberries",
            emoji: "🧁"
        },
        {
            name: "Chocolate Chip Cookie",
            price: "$2.75",
            description: "Warm cookie with melted chocolate chips",
            emoji: "🍪"
        }
    ]
};

// Menu Category Switching
const categoryButtons = document.querySelectorAll('.category-btn');
const menuItemsContainer = document.getElementById('menuItems');

function loadMenuItems(category) {
    const items = menuData[category];
    menuItemsContainer.innerHTML = '';
    
    items.forEach(item => {
        const menuItem = document.createElement('div');
        menuItem.className = 'menu-item';
        menuItem.innerHTML = `
            <div class="menu-item-image">${item.emoji}</div>
            <h3>${item.name}</h3>
            <div class="menu-item-price">${item.price}</div>
            <p class="menu-item-description">${item.description}</p>
        `;
        menuItemsContainer.appendChild(menuItem);
    });
}

// Set active category and load items
categoryButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Remove active class from all buttons
        categoryButtons.forEach(btn => btn.classList.remove('active'));
        // Add active class to clicked button
        button.classList.add('active');
        // Load the corresponding menu items
        const category = button.getAttribute('data-category');
        loadMenuItems(category);
    });
});

// Load coffee menu by default
loadMenuItems('coffee');

// Contact Form Handling
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const formData = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        subject: document.getElementById('subject').value,
        message: document.getElementById('message').value
    };
    
    // Here you would typically send the data to a server
    console.log('Contact form submitted:', formData);
    
    // Show success message
    alert('Thank you for your message! We will get back to you within 24 hours.');
    
    // Reset form
    this.reset();
});

// Navbar background change on scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(139, 69, 19, 0.95)';
        navbar.style.backdropFilter = 'blur(10px)';
    } else {
        navbar.style.background = '#8B4513';
        navbar.style.backdropFilter = 'none';
    }
});

// Add loading animation for menu items
const menuObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, {
    threshold: 0.1
});

// Observe menu items when they're added
function observeMenuItems() {
    document.querySelectorAll('.menu-item').forEach(item => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(20px)';
        item.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        menuObserver.observe(item);
    });
}

// Initial observation
observeMenuItems();

// Re-observe when menu category changes
const originalLoadMenuItems = loadMenuItems;
loadMenuItems = function(category) {
    originalLoadMenuItems(category);
    setTimeout(observeMenuItems, 100);
};

// Add page load animation
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// Simple booking system (could be expanded)
function makeReservation() {
    const name = prompt('Please enter your name for the reservation:');
    if (name) {
        const date = prompt('Preferred date (e.g., MM/DD/YYYY):');
        const time = prompt('Preferred time (e.g., 2:00 PM):');
        const guests = prompt('Number of guests:');
        
        if (date && time && guests) {
            alert(Thank you, ${name}! Your reservation for ${guests} guests on ${date} at ${time} has been received. We will confirm shortly.);
        }
    }
}

// Add reservation button to location section
const locationInfo = document.querySelector('.location-info');
const reservationBtn = document.createElement('button');
reservationBtn.textContent = 'Make Reservation';
reservationBtn.className = 'cta-button primary';
reservationBtn.style.marginTop = '1rem';
reservationBtn.onclick = makeReservation;
locationInfo.appendChild(reservationBtn);
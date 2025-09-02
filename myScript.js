// DOM Elements
const menuGrid = document.querySelector('.menu-grid');
const cartIcon = document.querySelector('.cart-icon');
const cartCount = document.querySelector('.cart-count');
const cartModal = document.querySelector('.cart-modal');
const closeCart = document.querySelector('.close-cart');
const cartItemsContainer = document.querySelector('.cart-items');
const cartTotal = document.getElementById('cart-total');
const checkoutBtn = document.querySelector('.checkout-btn');

// Menu data with corrected image URLs and categories
const menuItems = [
    {
        id: 1,
        name: "Margherita Pizza",
        description: "Classic pizza with tomato sauce, mozzarella, and basil",
        price: 12.99,
        image: "https://cdn.loveandlemons.com/wp-content/uploads/2023/07/margherita-pizza-recipe.jpg",
        category: "main"
    },
    {
        id: 2,
        name: "Caesar Salad",
        description: "Fresh romaine lettuce with Caesar dressing and croutons",
        price: 8.99,
        image: "https://images.unsplash.com/photo-1550304943-4f24f54ddde9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
        category: "starter"
    },
    {
        id: 3,
        name: "Beef Burger",
        description: "Juicy beef patty with lettuce, tomato, and special sauce",
        price: 14.99,
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
        category: "main"
    },
    {
        id: 4,
        name: "Chicken Pasta",
        description: "Grilled chicken with al dente pasta in creamy sauce",
        price: 13.99,
        image: "https://www.cookingclassy.com/wp-content/uploads/2017/08/margherita-pizza-9.jpg",
        category: "main"
    },
    {
        id: 5,
        name: "Sushi Platter",
        description: "Assorted fresh sushi with wasabi and soy sauce",
        price: 18.99,
        image: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
        category: "main"
    },
    {
        id: 6,
        name: "Chocolate Cake",
        description: "Rich chocolate cake with layers of chocolate mousse",
        price: 7.99,
        image: "https://inbloombakery.com/wp-content/uploads/2022/04/chocolate-drip-cake-featured-image.jpg",
        category: "desserts"
    },
    {
        id: 7,
        name: "Fruit Tart",
        description: "A buttery crust filled with custard and fresh seasonal fruits",
        price: 6.50,
        image: "https://www.abakingjourney.com/wp-content/uploads/2022/04/Mini-Fruit-Tarts-Feature.jpg",
        category: "desserts"
    },
    {
        id: 8,
        name: "New York Cheesecake",
        description: "Creamy cheesecake on a graham cracker crust, topped with berry compote",
        price: 8.50,
        image: "https://thescranline.com/wp-content/uploads/2023/05/NEW-YORK-STYLE-CHEESECAKE-S-01.jpg",
        category: "desserts"
    },
    {
        id: 9,
        name: "Croissant",
        description: "Buttery, flaky croissant, baked to a golden crisp",
        price: 3.50,
        image: "img/croissant.jpeg",
        category: "desserts"
    },
    {
        id: 10,
        name: "Garlic Bread",
        description: "Toasted bread with garlic butter and herbs",
        price: 5.99,
        image: "https://thebusybaker.ca/wp-content/uploads/2018/08/easy-homemade-garlic-bread-fbig3.jpg",
        category: "starter"
    },
    {
        id: 11,
        name: "Soft Drink",
        description: "Refreshing cola with ice and lemon",
        price: 2.99,
        image: "https://images.squarespace-cdn.com/content/v1/56a2785c69a91af45e06a188/87f696ca-1969-4054-be87-d1a1e87ff8bc/Non-alcoholic+Cocktail+Restaurant.png",
        category: "drink"
    },
    {
        id: 12,
        name: "Fresh Juice",
        description: "Freshly squeezed orange juice",
        price: 3.99,
        image: "img/juice.jpeg",
        category: "drink"
    },
    {
        id: 13,
        name: "Lemonade",
        description: "Classic homemade lemonade, tangy and refreshing",
        price: 3.50,
        image: "img/lemon.jpeg",
        category: "drink"
    },
    {
        id: 14,
        name: "Iced Tea",
        description: "Brewed black tea served over ice with a hint of lemon",
        price: 2.99,
        image: "img/iced.jpeg",
        category: "drink"
    },
    {
        id: 15,
        name: "Sparkling Water",
        description: "Crisp, carbonated water with a slice of lime",
        price: 2.50,
        image: "img/water.jpeg",
        category: "drink"
    },
    {
        id: 16,
        name: "Mushroom Soup",
        description: "Creamy mushroom soup with croutons",
        price: 6.99,
        image: "https://images.unsplash.com/photo-1547592180-85f173990554?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
        category: "starter"
    }
];

// Contact information
const contactInfo = {
    phone: "123-456-7890",
    email: "contact@restaurant.com",
    address: "123 Main Street, City, Country",
    mapsUrl: "https://maps.app.goo.gl/9uT2p19z3zX6jM426"
};

// Cart state
let cart = [];
let currentCategory = 'all'; // Default to show all categories
let contactSectionCreated = false; // Flag to track if contact section has been created

// Initialize the app
function init() {
    renderCategoryFilters();
    renderMenuItems();
    renderContactSection();
    setupEventListeners();
}

// Render category filter buttons
function renderCategoryFilters() {
    // Create category filters container if it doesn't exist
    let categoryFilters = document.querySelector('.category-filters');
    if (!categoryFilters) {
        categoryFilters = document.createElement('div');
        categoryFilters.className = 'category-filters';
        menuGrid.parentNode.insertBefore(categoryFilters, menuGrid);
    }

    // Get unique categories
    const categories = ['all', ...new Set(menuItems.map(item => item.category))];

    categoryFilters.innerHTML = '';

    categories.forEach(category => {
        const button = document.createElement('button');
        button.className = 'category-btn';
        button.textContent = category.charAt(0).toUpperCase() + category.slice(1);
        button.setAttribute('data-category', category);

        if (category === currentCategory) {
            button.classList.add('active');
        }

        categoryFilters.appendChild(button);
    });
}

// Render menu items based on selected category
function renderMenuItems() {
    menuGrid.innerHTML = '';

    const itemsToRender = currentCategory === 'all'
        ? menuItems
        : menuItems.filter(item => item.category === currentCategory);

    if (itemsToRender.length === 0) {
        menuGrid.innerHTML = '<p class="no-items">No items in this category</p>';
        return;
    }

    itemsToRender.forEach(item => {
        const menuItemElement = document.createElement('div');
        menuItemElement.className = 'menu-item';
        menuItemElement.innerHTML = `
            <img src="${item.image}" alt="${item.name}" onerror="this.src='https://via.placeholder.com/600x400?text=Image+Not+Available'">
            <div class="menu-item-content">
                <h3>${item.name}</h3>
                <p>${item.description}</p>
                <div class="menu-item-footer">
                    <span class="price">$${item.price.toFixed(2)}</span>
                    <button class="add-to-cart" data-id="${item.id}">Add to Cart</button>
                </div>
            </div>
        `;
        menuGrid.appendChild(menuItemElement);
    });
}

// Render contact section
function renderContactSection() {
    // Check if contact section already exists using our flag
    if (contactSectionCreated) {
        return;
    }

    const contactSection = document.createElement('section');
    contactSection.id = 'contact'; // Add ID for better targeting
    contactSection.className = 'contact';
    contactSection.innerHTML = `
        <div class="container">
            <h2 class="section-title">Contact Us</h2>
            <div class="contact-info">
                <div class="contact-item" id="phone-contact">
                    <i class="fas fa-phone"></i>
                    <p>${contactInfo.phone}</p>
                </div>
                <div class="contact-item" id="email-contact">
                    <i class="fas fa-envelope"></i>
                    <p>${contactInfo.email}</p>
                </div>
                <div class="contact-item" id="location-contact">
                    <i class="fas fa-map-marker-alt"></i>
                    <p>${contactInfo.address}</p>
                </div>
            </div>
        </div>
    `;

    // Append to the section with id="contact" in your existing HTML
    const contactContainer = document.querySelector('section#contact');
    if (contactContainer) {
        contactContainer.innerHTML = contactSection.innerHTML;
    } else {
        document.body.appendChild(contactSection);
    }
    
    // Set flag to true to prevent creating it again
    contactSectionCreated = true;
}

// Setup event listeners
function setupEventListeners() {
    // Category filter buttons
    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('category-btn')) {
            currentCategory = e.target.getAttribute('data-category');
            renderCategoryFilters();
            renderMenuItems();
        }
    });

    // Cart icon click
    cartIcon.addEventListener('click', () => {
        cartModal.style.display = 'flex';
        renderCartItems();
    });

    // Close cart
    closeCart.addEventListener('click', () => {
        cartModal.style.display = 'none';
    });

    // Close cart when clicking outside
    window.addEventListener('click', (e) => {
        if (e.target === cartModal) {
            cartModal.style.display = 'none';
        }
    });

    // Add to cart buttons
    menuGrid.addEventListener('click', (e) => {
        if (e.target.classList.contains('add-to-cart')) {
            const itemId = parseInt(e.target.getAttribute('data-id'));
            addToCart(itemId);
        }
    });

    // Cart item actions
    cartItemsContainer.addEventListener('click', (e) => {
        if (e.target.classList.contains('quantity-increase')) {
            const itemId = parseInt(e.target.getAttribute('data-id'));
            updateQuantity(itemId, 1);
        } else if (e.target.classList.contains('quantity-decrease')) {
            const itemId = parseInt(e.target.getAttribute('data-id'));
            updateQuantity(itemId, -1);
        } else if (e.target.classList.contains('remove-item')) {
            const itemId = parseInt(e.target.getAttribute('data-id'));
            removeFromCart(itemId);
        }
    });

    // Checkout button
    checkoutBtn.addEventListener('click', () => {
        if (cart.length === 0) {
            alert('Your cart is empty!');
            return;
        }

        alert('Order placed successfully! Thank you for your order.');
        cart = [];
        updateCartCount();
        cartModal.style.display = 'none';
    });

    // Contact items
    document.addEventListener('click', (e) => {
        if (e.target.closest('#phone-contact')) {
            window.location.href = `tel:${contactInfo.phone}`;
        } else if (e.target.closest('#email-contact')) {
            window.location.href = `mailto:${contactInfo.email}`;
        } else if (e.target.closest('#location-contact')) {
            window.open(contactInfo.mapsUrl, '_blank');
        }
    });
}

// Add item to cart
function addToCart(itemId) {
    const item = menuItems.find(item => item.id === itemId);

    if (!item) {
        console.error(`Item with ID ${itemId} not found`);
        return;
    }

    const existingItem = cart.find(cartItem => cartItem.id === itemId);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...item,
            quantity: 1
        });
    }

    updateCartCount();

    // Show notification
    showNotification(`${item.name} added to cart!`);
}

// Update item quantity
function updateQuantity(itemId, change) {
    const item = cart.find(cartItem => cartItem.id === itemId);

    if (item) {
        item.quantity += change;

        if (item.quantity <= 0) {
            removeFromCart(itemId);
        } else {
            updateCartCount();
            renderCartItems();
        }
    }
}

// Remove item from cart
function removeFromCart(itemId) {
    cart = cart.filter(cartItem => cartItem.id !== itemId);
    updateCartCount();
    renderCartItems();
}

// Update cart count
function updateCartCount() {
    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
    cartCount.textContent = totalItems;
}

// Render cart items
function renderCartItems() {
    cartItemsContainer.innerHTML = '';

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p>Your cart is empty</p>';
        cartTotal.textContent = '0.00';
        return;
    }

    cart.forEach(item => {
        const cartItemElement = document.createElement('div');
        cartItemElement.className = 'cart-item';
        cartItemElement.innerHTML = `
            <img src="${item.image}" alt="${item.name}" onerror="this.src='https://via.placeholder.com/100x100?text=Image+Not+Available'">
            <div class="cart-item-info">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">$${item.price.toFixed(2)}</div>
            </div>
            <div class="cart-item-quantity">
                <button class="quantity-decrease" data-id="${item.id}">-</button>
                <span>${item.quantity}</span>
                <button class="quantity-increase" data-id="${item.id}">+</button>
            </div>
            <button class="remove-item" data-id="${item.id}">Remove</button>
        `;
        cartItemsContainer.appendChild(cartItemElement);
    });

    updateCartTotal();
}

// Update cart total
function updateCartTotal() {
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotal.textContent = total.toFixed(2);
}

// Show notification
function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.classList.add('show');
    }, 10);

    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', init);
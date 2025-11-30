```javascript
// Product Data
const products = [
    {
        id: 1,
        name: "Royal Velvet Clutch",
        category: "Handbags",
        price: "₦45,000",
        image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 2,
        name: "Gold Stiletto Pumps",
        category: "Footwear",
        price: "₦35,000",
        image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 3,
        name: "Ochanja Leather Tote",
        category: "Handbags",
        price: "₦28,000",
        image: "https://images.unsplash.com/photo-1591561954557-26941169b49e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 4,
        name: "Crystal Embellished Heels",
        category: "Footwear",
        price: "₦55,000",
        image: "https://images.unsplash.com/photo-1562273138-f46be4ebdf33?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 5,
        name: "Lagos Party Sandals",
        category: "Footwear",
        price: "₦22,000",
        image: "https://images.unsplash.com/photo-1515347619252-60a6bf4fffce?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 6,
        name: "Mini Crossbody Gem",
        category: "Handbags",
        price: "₦18,000",
        image: "https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    }
];

// News Data
const newsData = [
    {
        title: "Lagos Trade Fair 2025: Beauty Empire Takes Center Stage",
        snippet: "Crowds gathered at the main arena as we unveiled our new summer collection...",
        date: "2 Hours Ago"
    },
    {
        title: "New Market Regulations in Ochanja Boost Local Production",
        snippet: "Traders welcome the new initiatives supporting indigenous fashion brands...",
        date: "5 Hours Ago"
    },
    {
        title: "Naira Gains Strength: Luxury Imports Become More Affordable",
        snippet: "Good news for fashion lovers as prices for international brands stabilize...",
        date: "1 Day Ago"
    }
];

// Comments Data
const commentsData = [
    {
        name: "Chidinma O.",
        text: "I ordered the Gold Stilettos for my wedding, and they arrived in Awka within 2 days! Absolutely stunning.",
        location: "Awka"
    },
    {
        name: "Mrs. Adebayo",
        text: "The quality of the handbags is top-notch. Feels just like the ones I buy in London. Kudos!",
        location: "Lagos"
    },
    {
        name: "Ngozi K.",
        text: "Finally, a store that understands Ochanja vibes but with class. Loving my new tote.",
        location: "Onitsha"
    }
];

// DOM Content Loaded
document.addEventListener('DOMContentLoaded', () => {
    // Render Products
    const productGrid = document.getElementById('product-grid');
    if (productGrid) {
        renderProducts(products);
    }

    // Render News
    const newsGrid = document.getElementById('news-grid');
    if (newsGrid) {
        renderNews();
    }

    // Render Comments
    const commentsContainer = document.getElementById('comments-container');
    if (commentsContainer) {
        renderComments();
    }

    // Handle Tracking Form
    const trackingForm = document.getElementById('trackingForm');
    if (trackingForm) {
        trackingForm.addEventListener('submit', handleTracking);
    }

    // Handle Checkout Form
    const checkoutForm = document.getElementById('checkoutForm');
    if (checkoutForm) {
        initCheckout();
        checkoutForm.addEventListener('submit', handleCheckoutSubmit);
    }

    // Handle Comment Form
    const commentForm = document.getElementById('commentForm');
    if (commentForm) {
        commentForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert("Thank you! Your comment has been submitted for review.");
            commentForm.reset();
        });
    }
});

// Render Products
function renderProducts(items) {
    const grid = document.getElementById('product-grid');
    grid.innerHTML = items.map(item => `
    < div class="col-md-4 mb-4 animate__animated animate__fadeIn" >
        <div class="card h-100 border-0 shadow-sm">
            <img src="${item.image}" class="card-img-top" alt="${item.name}">
                <div class="card-body text-center">
                    <h5 class="card-title font-serif">${item.name}</h5>
                    <p class="text-muted small text-uppercase">${item.category}</p>
                    <p class="text-gold fw-bold fs-5">${item.price}</p>
                    <button class="btn btn-outline-dark btn-sm rounded-pill px-4" onclick="buyProduct('${item.name}', '${item.price}', '${item.image}')">Buy Now</button>
                </div>
        </div>
        </div >
    `).join('');
}

// Filter Products
function filterProducts(category) {
    const buttons = document.querySelectorAll('#shop button');
    buttons.forEach(btn => btn.classList.remove('active', 'btn-dark'));
    buttons.forEach(btn => btn.classList.add('btn-outline-dark'));

    event.target.classList.remove('btn-outline-dark');
    event.target.classList.add('btn-dark', 'active');

    if (category === 'all') {
        renderProducts(products);
    } else {
        const filtered = products.filter(p => p.category === category);
        renderProducts(filtered);
    }
}

// Render News
function renderNews() {
    const grid = document.getElementById('news-grid');
    grid.innerHTML = newsData.map(news => `
    < div class="col-md-4" >
        <div class="p-4 bg-white border rounded h-100 hover-shadow">
            <span class="badge bg-gold mb-2">Local News</span>
            <h5 class="fw-bold mb-2">${news.title}</h5>
            <p class="text-muted small mb-3">${news.snippet}</p>
            <small class="text-secondary"><i class="far fa-clock me-1"></i> ${news.date}</small>
        </div>
        </div >
    `).join('');
}

// Render Comments
function renderComments() {
    const container = document.getElementById('comments-container');
    container.innerHTML = commentsData.map((comment, index) => `
    < div class="carousel-item ${index === 0 ? 'active' : ''}" >
        <div class="d-flex flex-column align-items-center justify-content-center text-center p-5">
            <div class="mb-4">
                <i class="fas fa-quote-left fa-3x text-gold opacity-50"></i>
            </div>
            <p class="lead fst-italic mb-4" style="max-width: 700px;">"${comment.text}"</p>
            <h5 class="fw-bold text-gold mb-0">${comment.name}</h5>
            <small class="text-white-50">${comment.location}</small>
        </div>
        </div >
    `).join('');
}

// Buy Product - Redirect to Checkout
function buyProduct(name, price, image) {
    // Store selected product in localStorage
    const product = { name, price, image };
    localStorage.setItem('selectedProduct', JSON.stringify(product));
    window.location.href = 'checkout.html';
}

// Initialize Checkout Page
function initCheckout() {
    const productData = localStorage.getItem('selectedProduct');
    if (productData) {
        const product = JSON.parse(productData);
        const container = document.getElementById('orderSummaryContent');

        container.innerHTML = `
    < div class="d-flex align-items-center" >
        <img src="${product.image}" class="rounded me-3" width="60" height="60" style="object-fit: cover;">
            <div>
                <h6 class="mb-0 fw-bold">${product.name}</h6>
                <small class="text-muted">Qty: 1</small>
            </div>
            <div class="ms-auto fw-bold">${product.price}</div>
        </div>
`;

        // Update totals
        const priceNum = parseInt(product.price.replace(/[^\d]/g, ''));
        const deliveryNum = 2500; // Default FedEx

        document.getElementById('summarySubtotal').textContent = product.price;
        document.getElementById('summaryTotal').textContent = '₦' + (priceNum + deliveryNum).toLocaleString();

        // Listen for delivery agent change
        const radios = document.getElementsByName('deliveryAgent');
        radios.forEach(radio => {
            radio.addEventListener('change', (e) => {
                let deliveryCost = 0;
                if (e.target.value === 'FedEx') deliveryCost = 2500;
                if (e.target.value === 'DHL') deliveryCost = 3000;
                if (e.target.value === 'Local Bike') deliveryCost = 1000;

                document.getElementById('summaryDelivery').textContent = '₦' + deliveryCost.toLocaleString();
                document.getElementById('summaryTotal').textContent = '₦' + (priceNum + deliveryCost).toLocaleString();
            });
        });
    }
}

// Handle Checkout Submit
function handleCheckoutSubmit(e) {
    e.preventDefault();

    // Simulate processing
    const btn = e.target.querySelector('button[type="submit"]');
    const originalText = btn.textContent;
    btn.disabled = true;
    btn.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Processing Payment...';

    setTimeout(() => {
        const trackingNum = generateTrackingNumber();
        // Store this new tracking number in a "session" database (localStorage) for the tracking page to find
        const agent = document.querySelector('input[name="deliveryAgent"]:checked').value;
        const city = document.querySelector('select').value;

        saveTrackingData(trackingNum, agent, city);

        document.getElementById('newTrackingNum').textContent = trackingNum;
        const successModal = new bootstrap.Modal(document.getElementById('successModal'));
        successModal.show();

        btn.disabled = false;
        btn.textContent = originalText;
    }, 2000);
}

function saveTrackingData(id, agent, city) {
    const history = [
        { status: 'Order Placed', location: 'Online Store', time: 'Just Now' },
        { status: 'Payment Confirmed', location: 'Bank', time: 'Just Now' },
        { status: 'Handed to Delivery Agent', location: `${ agent } Facility`, time: 'Pending' }
    ];

    const data = {
        status: 'Order Placed',
        location: 'Processing',
        history: history,
        agent: agent,
        destination: city
    };

    localStorage.setItem(id, JSON.stringify(data));
}

// Generate Random Tracking Number
function generateTrackingNumber() {
    const random = Math.floor(1000 + Math.random() * 9000);
    const suffix = ['US', 'UK', 'NG', 'CA'][Math.floor(Math.random() * 4)];
    return `BE24 - ${ random } -${ suffix } `;
}

// Tracking Logic
const trackingDatabase = {
    'BE24-1001-US': {
        status: 'Delivered', location: 'Awka', history: [
            { status: 'Delivered', location: 'Awka', time: 'Today, 10:30 AM' },
            { status: 'Out for Delivery', location: 'Awka', time: 'Today, 08:15 AM' },
            { status: 'Arrived at Facility', location: 'Awka', time: 'Yesterday, 04:00 PM' },
            { status: 'In Transit', location: 'Lagos', time: '2 Days Ago' },
            { status: 'Handed to Delivery Agent', location: 'FedEx Lagos', time: '3 Days Ago' },
            { status: 'Order Placed', location: 'Online Store', time: '3 Days Ago' }
        ]
    },
    'BE24-2023-UK': {
        status: 'In Transit', location: '3-3 Nkwelle', history: [
            { status: 'In Transit', location: '3-3 Nkwelle', time: 'Today, 09:00 AM' },
            { status: 'Departed Facility', location: 'Aguleri', time: 'Yesterday, 06:30 PM' },
            { status: 'Handed to Delivery Agent', location: 'DHL Onitsha', time: '2 Days Ago' },
            { status: 'Order Placed', location: 'Online Store', time: '2 Days Ago' }
        ]
    },
    'BE24-5500-NG': {
        status: 'Pending', location: 'Aguleri', history: [
            { status: 'Order Processed', location: 'Aguleri', time: 'Just Now' },
            { status: 'Payment Confirmed', location: 'Bank', time: '5 Mins Ago' },
            { status: 'Order Placed', location: 'Online Store', time: '10 Mins Ago' }
        ]
    },
    'BE24-9988-CA': {
        status: 'Out for Delivery', location: 'Awka', history: [
            { status: 'Out for Delivery', location: 'Awka', time: 'Today, 07:45 AM' },
            { status: 'Arrived at Facility', location: 'Awka', time: 'Yesterday, 08:00 PM' },
            { status: 'In Transit', location: 'Enugu', time: '2 Days Ago' },
            { status: 'Handed to Delivery Agent', location: 'Local Bike', time: '3 Days Ago' },
            { status: 'Order Placed', location: 'Online Store', time: '3 Days Ago' }
        ]
    }
};

function handleTracking(e) {
    e.preventDefault();
    const input = document.getElementById('trackingInput').value.trim();
    const resultDiv = document.getElementById('trackingResult');
    const errorDiv = document.getElementById('trackingError');

    if (!resultDiv || !errorDiv) {
        window.location.href = `tracking.html ? id = ${ input } `;
        return;
    }

    // Check LocalStorage first (for newly created orders)
    const localData = localStorage.getItem(input);
    if (localData) {
        showTrackingResult(input, JSON.parse(localData));
        return;
    }

    if (trackingDatabase[input]) {
        showTrackingResult(input, trackingDatabase[input]);
    } else {
        if (input.match(/^BE24-\d{4}-[A-Z]{2}$/)) {
            const simulatedData = generateSimulatedStatus();
            showTrackingResult(input, simulatedData);
        } else {
            resultDiv.classList.add('d-none');
            errorDiv.classList.remove('d-none');
        }
    }
}

function showTrackingResult(id, data) {
    const resultDiv = document.getElementById('trackingResult');
    const errorDiv = document.getElementById('trackingError');
    const timelineContainer = document.getElementById('timelineContainer');
    const displayId = document.getElementById('displayTrackingId');
    const estimatedDelivery = document.getElementById('estimatedDelivery');

    errorDiv.classList.add('d-none');
    resultDiv.classList.remove('d-none');

    displayId.textContent = id;
    estimatedDelivery.textContent = "2-3 Business Days";

    timelineContainer.innerHTML = data.history.map(event => `
    < div class="timeline-item" >
        <div class="timeline-content">
            <h5>${event.status}</h5>
            <p class="mb-0 text-muted"><i class="fas fa-map-marker-alt me-2"></i>${event.location}</p>
            <span class="timeline-date">${event.time}</span>
        </div>
        </div >
    `).join('');
}

function generateSimulatedStatus() {
    const locations = ['Awka', '3-3 Nkwelle', 'Aguleri'];
    const randomLoc = locations[Math.floor(Math.random() * locations.length)];

    return {
        status: 'In Transit',
        location: randomLoc,
        history: [
            { status: 'In Transit', location: randomLoc, time: 'Today, Just Now' },
            { status: 'Handed to Delivery Agent', location: 'Lagos Facility', time: 'Yesterday' },
            { status: 'Payment Confirmed', location: 'Bank', time: '2 Days Ago' },
            { status: 'Order Placed', location: 'Online Store', time: '2 Days Ago' }
        ]
    };
}
```

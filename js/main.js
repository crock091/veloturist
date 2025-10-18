// Main JavaScript functionality for VELOTURIST

// Global variables
let cart = [];
let currentBooking = {};

// DOM Elements
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const cartCount = document.querySelector('.cart-count');

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    // Mobile menu toggle
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', toggleMobileMenu);
    }
    
    // Update cart count on load
    updateCartCount();
    
    // Quick booking form
    const quickBookingForm = document.querySelector('.quick-booking .btn-primary');
    if (quickBookingForm) {
        quickBookingForm.addEventListener('click', handleQuickBooking);
    }
    
    // Set minimum date for date inputs
    setMinimumDates();
    
    // Initialize smooth scrolling for anchor links
    initSmoothScrolling();
    
    // Load cart from localStorage
    loadCartFromStorage();
    
    // Initialize add-to-cart buttons
    initAddToCartButtons();
    
    // Initialize booking buttons
    initBookingButtons();
    
    // Initialize form submissions
    initFormSubmissions();
});

// Mobile menu toggle
function toggleMobileMenu() {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
    
    // Animate hamburger bars
    const bars = hamburger.querySelectorAll('.bar');
    bars.forEach((bar, index) => {
        if (hamburger.classList.contains('active')) {
            if (index === 0) bar.style.transform = 'rotate(-45deg) translate(-5px, 6px)';
            if (index === 1) bar.style.opacity = '0';
            if (index === 2) bar.style.transform = 'rotate(45deg) translate(-5px, -6px)';
        } else {
            bar.style.transform = 'none';
            bar.style.opacity = '1';
        }
    });
}

// Close mobile menu when clicking outside
document.addEventListener('click', function(e) {
    if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
        
        // Reset hamburger bars
        const bars = hamburger.querySelectorAll('.bar');
        bars.forEach(bar => {
            bar.style.transform = 'none';
            bar.style.opacity = '1';
        });
    }
});

// Quick booking functionality
function handleQuickBooking() {
    const serviceType = document.getElementById('service-type')?.value;
    const startDate = document.getElementById('start-date')?.value;
    const endDate = document.getElementById('end-date')?.value;
    const bikesCount = document.getElementById('bikes-count')?.value;
    
    if (!serviceType || !startDate || !endDate) {
        showNotification('Compila tutti i campi obbligatori', 'error');
        return;
    }
    
    if (new Date(startDate) >= new Date(endDate)) {
        showNotification('La data di fine deve essere successiva alla data di inizio', 'error');
        return;
    }
    
    // Redirect based on service type
    const baseUrl = window.location.pathname.includes('/pages/') ? '' : 'pages/';
    
    switch(serviceType) {
        case 'noleggio':
            window.location.href = `${baseUrl}noleggio.html?start=${startDate}&end=${endDate}&bikes=${bikesCount}`;
            break;
        case 'tour':
            window.location.href = `${baseUrl}tour.html?date=${startDate}&participants=${bikesCount}`;
            break;
        case 'noleggio-tour':
            window.location.href = `${baseUrl}prenotazione.html?service=combo&start=${startDate}&end=${endDate}&bikes=${bikesCount}`;
            break;
        default:
            showNotification('Seleziona un tipo di servizio', 'error');
    }
}

// Cart functionality
function addToCart(item) {
    // DEBUG: Log dell'item ricevuto
    console.log('🛒 DEBUG MAIN.JS: Item ricevuto in addToCart:', item);
    console.log('🛒 Carrello attuale prima dell\'aggiunta:', cart);
    
    // Check if item already exists in cart
    const existingItem = cart.find(cartItem => cartItem.id === item.id);
    console.log('🛒 Item esistente trovato:', existingItem);
    
    if (existingItem) {
        console.log('🛒 Aggiornando item esistente - vecchia quantità:', existingItem.quantity);
        existingItem.quantity += item.quantity || 1;
        console.log('🛒 Nuova quantità:', existingItem.quantity);
    } else {
        const newCartItem = {
            id: item.id,
            name: item.name,
            price: item.price,
            quantity: item.quantity || 1,
            type: item.type || 'bike',
            duration: item.duration || 1,
            days: item.days || item.duration || 1,
            startDate: item.startDate,
            endDate: item.endDate,
            bikeSize: item.bikeSize,
            pickupTime: item.pickupTime,
            returnTime: item.returnTime
        };
        console.log('🛒 Aggiungendo nuovo item al carrello:', newCartItem);
        cart.push(newCartItem);
    }
    
    console.log('🛒 Carrello finale dopo aggiunta:', cart);
    updateCartCount();
    saveCartToStorage();
    showNotification(`${item.name} aggiunto al carrello`, 'success');
}

function removeFromCart(itemId) {
    cart = cart.filter(item => item.id !== itemId);
    updateCartCount();
    saveCartToStorage();
    showNotification('Articolo rimosso dal carrello', 'info');
}

function updateCartCount() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    if (cartCount) {
        cartCount.textContent = totalItems;
    }
}

function calculateCartTotal() {
    return cart.reduce((total, item) => total + (item.price * item.quantity * item.duration), 0);
}

// Local storage functions
function saveCartToStorage() {
    localStorage.setItem('veloturistCart', JSON.stringify(cart));
}

function loadCartFromStorage() {
    const savedCart = localStorage.getItem('veloturistCart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
        updateCartCount();
    }
}

// Set minimum dates for date inputs
function setMinimumDates() {
    const today = new Date().toISOString().split('T')[0];
    const dateInputs = document.querySelectorAll('input[type=\"date\"]');
    
    dateInputs.forEach(input => {
        input.min = today;
        
        // Update end date minimum when start date changes
        if (input.id?.includes('start') || input.id?.includes('from')) {
            input.addEventListener('change', function() {
                const endDateInput = document.querySelector(`#${input.id.replace('start', 'end').replace('from', 'to')}`);
                if (endDateInput) {
                    endDateInput.min = input.value;
                    if (endDateInput.value && endDateInput.value <= input.value) {
                        endDateInput.value = '';
                    }
                }
            });
        }
    });
}

// Notification system
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => notification.remove());
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-message">${message}</span>
            <button class="notification-close" onclick="this.parentElement.parentElement.remove()">
                <i class="fas fa-times"></i>
            </button>
        </div>
    `;
    
    // Add to page
    document.body.appendChild(notification);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.remove();
        }
    }, 5000);
    
    // Add styles if not already present
    if (!document.querySelector('#notification-styles')) {
        const styles = document.createElement('style');
        styles.id = 'notification-styles';
        styles.textContent = `
            .notification {
                position: fixed;
                top: 100px;
                right: 20px;
                z-index: 10000;
                min-width: 300px;
                max-width: 500px;
                border-radius: 8px;
                box-shadow: 0 4px 12px rgba(0,0,0,0.15);
                animation: slideInRight 0.3s ease;
            }
            
            .notification-info { background: #2196F3; color: white; }
            .notification-success { background: #4CAF50; color: white; }
            .notification-error { background: #f44336; color: white; }
            .notification-warning { background: #ff9800; color: white; }
            
            .notification-content {
                display: flex;
                align-items: center;
                justify-content: space-between;
                padding: 1rem;
            }
            
            .notification-message {
                flex: 1;
                margin-right: 1rem;
            }
            
            .notification-close {
                background: none;
                border: none;
                color: inherit;
                cursor: pointer;
                font-size: 1.2rem;
                opacity: 0.8;
                transition: opacity 0.2s;
            }
            
            .notification-close:hover {
                opacity: 1;
            }
            
            @keyframes slideInRight {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
        `;
        document.head.appendChild(styles);
    }
}

// Modal functionality
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
}

// Close modal when clicking outside
window.addEventListener('click', function(e) {
    if (e.target.classList.contains('modal')) {
        e.target.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
});

// Close modal when clicking close button
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('close') || e.target.parentElement.classList.contains('close')) {
        const modal = e.target.closest('.modal');
        if (modal) {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    }
});

// Smooth scrolling for anchor links
function initSmoothScrolling() {
    const anchorLinks = document.querySelectorAll('a[href^=\"#\"]');
    
    anchorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            
            // Verifica che l'ID sia valido (non solo '#' o vuoto)
            if (targetId && targetId.length > 1 && targetId.startsWith('#')) {
                const targetElement = document.querySelector(targetId);
                
                if (targetElement) {
                    e.preventDefault();
                    targetElement.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });
}

// Form validation utilities
function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function validatePhone(phone) {
    const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
    return phoneRegex.test(phone.replace(/\s/g, ''));
}

function validateForm(formElement) {
    const requiredFields = formElement.querySelectorAll('[required]');
    let isValid = true;
    let firstInvalidField = null;
    
    requiredFields.forEach(field => {
        const value = field.value.trim();
        
        // Remove previous error styling
        field.classList.remove('error');
        
        if (!value) {
            field.classList.add('error');
            isValid = false;
            if (!firstInvalidField) firstInvalidField = field;
        } else if (field.type === 'email' && !validateEmail(value)) {
            field.classList.add('error');
            isValid = false;
            if (!firstInvalidField) firstInvalidField = field;
        } else if (field.type === 'tel' && !validatePhone(value)) {
            field.classList.add('error');
            isValid = false;
            if (!firstInvalidField) firstInvalidField = field;
        }
    });
    
    // Focus on first invalid field
    if (!isValid && firstInvalidField) {
        firstInvalidField.focus();
        showNotification('Controlla i campi evidenziati in rosso', 'error');
    }
    
    // Add error styles if not already present
    if (!document.querySelector('#form-error-styles')) {
        const styles = document.createElement('style');
        styles.id = 'form-error-styles';
        styles.textContent = `
            .form-group input.error,
            .form-group select.error,
            .form-group textarea.error {
                border-color: #f44336 !important;
                background-color: #fff5f5 !important;
            }
        `;
        document.head.appendChild(styles);
    }
    
    return isValid;
}

// Calculate duration between two dates
function calculateDuration(startDate, endDate) {
    const start = new Date(startDate);
    const end = new Date(endDate);
    const diffTime = Math.abs(end - start);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
}

// Format price for display
function formatPrice(price) {
    return new Intl.NumberFormat('it-IT', {
        style: 'currency',
        currency: 'EUR'
    }).format(price);
}

// Get URL parameters
function getUrlParameter(name) {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get(name);
}

// Scroll to top functionality
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// Add scroll-to-top button
function addScrollToTopButton() {
    const button = document.createElement('button');
    button.className = 'scroll-to-top';
    button.innerHTML = '<i class="fas fa-arrow-up"></i>';
    button.onclick = scrollToTop;
    
    document.body.appendChild(button);
    
    // Show/hide button based on scroll position
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            button.classList.add('visible');
        } else {
            button.classList.remove('visible');
        }
    });
    
    // Add styles
    if (!document.querySelector('#scroll-to-top-styles')) {
        const styles = document.createElement('style');
        styles.id = 'scroll-to-top-styles';
        styles.textContent = `
            .scroll-to-top {
                position: fixed;
                bottom: 30px;
                right: 30px;
                width: 50px;
                height: 50px;
                background: #4CAF50;
                color: white;
                border: none;
                border-radius: 50%;
                cursor: pointer;
                font-size: 1.2rem;
                z-index: 1000;
                transition: all 0.3s ease;
                opacity: 0;
                visibility: hidden;
                transform: translateY(20px);
            }
            
            .scroll-to-top.visible {
                opacity: 1;
                visibility: visible;
                transform: translateY(0);
            }
            
            .scroll-to-top:hover {
                background: #45a049;
                transform: translateY(-2px);
            }
        `;
        document.head.appendChild(styles);
    }
}

// Initialize scroll-to-top button
document.addEventListener('DOMContentLoaded', addScrollToTopButton);

// Export functions for use in other scripts
window.VELOTURIST = {
    addToCart,
    removeFromCart,
    updateCartCount,
    calculateCartTotal,
    showNotification,
    openModal,
    closeModal,
    validateForm,
    validateEmail,
    validatePhone,
    calculateDuration,
    formatPrice,
    getUrlParameter
};

// Backward compatibility
window.EBikeRental = window.VELOTURIST;

// Initialize add-to-cart buttons
function initAddToCartButtons() {
    const addToCartButtons = document.querySelectorAll('.add-to-cart');
    
    addToCartButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            const bikeId = this.getAttribute('data-bike') || this.getAttribute('data-id');
            const bikeName = this.getAttribute('data-name');
            const bikePrice = parseFloat(this.getAttribute('data-price'));
            const bikeType = this.getAttribute('data-type') || 'bike';
            
            if (!bikeName || !bikePrice) {
                showNotification('Errore nei dati del prodotto', 'error');
                return;
            }
            
            // Get dates if available
            const startDate = document.getElementById('start-date')?.value;
            const endDate = document.getElementById('end-date')?.value;
            let duration = 1;
            
            if (startDate && endDate) {
                duration = calculateDuration(startDate, endDate);
                if (duration < 1) duration = 1;
            }
            
            const item = {
                id: bikeId || bikeName.toLowerCase().replace(/\s+/g, '-'),
                name: bikeName,
                price: bikePrice,
                type: bikeType,
                duration: duration,
                quantity: 1
            };
            
            addToCart(item);
        });
    });
}

// Initialize booking buttons
function initBookingButtons() {
    const bookTourButtons = document.querySelectorAll('.book-tour');
    const bookingButtons = document.querySelectorAll('.btn-booking');
    const quickBookButtons = document.querySelectorAll('.quick-book');
    
    // Tour booking buttons
    bookTourButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            const tourId = this.getAttribute('data-tour');
            const tourCard = this.closest('.tour-card');
            
            if (tourCard) {
                const tourName = tourCard.querySelector('h3')?.textContent;
                const tourPrice = tourCard.querySelector('.price')?.textContent;
                
                if (tourName && tourPrice) {
                    const price = parseFloat(tourPrice.replace(/[^\d,]/g, '').replace(',', '.'));
                    openBookingModal(tourId, tourName, price, 'tour');
                } else {
                    showNotification('Informazioni tour non disponibili', 'error');
                }
            }
        });
    });
    
    // Quick book buttons (e-bikes)
    quickBookButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            const bikeId = this.getAttribute('data-bike');
            const bikeCard = this.closest('.bike-card');
            
            if (bikeCard) {
                const bikeName = bikeCard.querySelector('h3')?.textContent;
                const bikePrice = bikeCard.querySelector('.price-options .price')?.textContent;
                
                if (bikeName && bikePrice) {
                    const price = parseFloat(bikePrice.replace(/[^\d,]/g, '').replace(',', '.'));
                    openBookingModal(bikeId, bikeName, price, 'bike');
                } else {
                    showNotification('Informazioni e-bike non disponibili', 'error');
                }
            }
        });
    });
    
    // Generic booking buttons
    bookingButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const modalId = this.getAttribute('data-modal') || 'booking-modal';
            openModal(modalId);
        });
    });
}

// Initialize form submissions
function initFormSubmissions() {
    const forms = document.querySelectorAll('form');
    
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            if (!validateForm(this)) {
                return;
            }
            
            const formType = this.getAttribute('data-form-type') || 'contact';
            
            switch(formType) {
                case 'contact':
                    handleContactForm(this);
                    break;
                case 'booking':
                    handleBookingForm(this);
                    break;
                case 'newsletter':
                    handleNewsletterForm(this);
                    break;
                default:
                    handleGenericForm(this);
            }
        });
    });
}

// Handle contact form submission
function handleContactForm(form) {
    const formData = new FormData(form);
    const submitButton = form.querySelector('button[type="submit"]');
    
    // Disable submit button
    submitButton.disabled = true;
    submitButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Invio in corso...';
    
    // Simulate form submission (replace with actual endpoint)
    setTimeout(() => {
        showNotification('Messaggio inviato con successo! Ti risponderemo presto.', 'success');
        form.reset();
        
        // Re-enable submit button
        submitButton.disabled = false;
        submitButton.innerHTML = '<i class="fas fa-paper-plane"></i> Invia Messaggio';
    }, 2000);
}

// Handle booking form submission
function handleBookingForm(form) {
    const formData = new FormData(form);
    const submitButton = form.querySelector('button[type="submit"]');
    
    // Disable submit button
    submitButton.disabled = true;
    submitButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Prenotazione in corso...';
    
    // Get form data
    const bookingData = {
        service: formData.get('service'),
        startDate: formData.get('start-date'),
        endDate: formData.get('end-date'),
        participants: formData.get('participants'),
        name: formData.get('name'),
        email: formData.get('email'),
        phone: formData.get('phone'),
        notes: formData.get('notes')
    };
    
    // Simulate booking submission
    setTimeout(() => {
        showNotification('Prenotazione ricevuta! Ti contatteremo per la conferma.', 'success');
        form.reset();
        
        // Close modal if inside one
        const modal = form.closest('.modal');
        if (modal) {
            closeModal(modal.id);
        }
        
        // Re-enable submit button
        submitButton.disabled = false;
        submitButton.innerHTML = 'Conferma Prenotazione';
    }, 2000);
}

// Handle newsletter form submission
function handleNewsletterForm(form) {
    const email = form.querySelector('input[type="email"]').value;
    const submitButton = form.querySelector('button[type="submit"]');
    
    submitButton.disabled = true;
    submitButton.textContent = 'Iscrizione...';
    
    setTimeout(() => {
        showNotification('Iscrizione alla newsletter completata!', 'success');
        form.reset();
        
        submitButton.disabled = false;
        submitButton.textContent = 'Iscriviti';
    }, 1500);
}

// Handle generic form submission
function handleGenericForm(form) {
    const submitButton = form.querySelector('button[type="submit"]');
    
    submitButton.disabled = true;
    
    setTimeout(() => {
        showNotification('Richiesta inviata con successo!', 'success');
        form.reset();
        submitButton.disabled = false;
    }, 1500);
}

// Open booking modal with pre-filled data
function openBookingModal(itemId, itemName, itemPrice, itemType) {
    const modal = document.getElementById('booking-modal') || createBookingModal();
    
    // Fill modal with item data
    const modalTitle = modal.querySelector('.modal-title');
    const serviceInput = modal.querySelector('input[name="service"]');
    const priceDisplay = modal.querySelector('.price-display');
    
    if (modalTitle) modalTitle.textContent = `Prenota: ${itemName}`;
    if (serviceInput) serviceInput.value = itemName;
    if (priceDisplay) priceDisplay.textContent = formatPrice(itemPrice);
    
    openModal('booking-modal');
}

// Create booking modal if it doesn't exist
function createBookingModal() {
    const modal = document.createElement('div');
    modal.id = 'booking-modal';
    modal.className = 'modal';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h2 class="modal-title">Prenota Servizio</h2>
                <span class="close">&times;</span>
            </div>
            <div class="modal-body">
                <form data-form-type="booking">
                    <input type="hidden" name="service" value="">
                    
                    <div class="form-row">
                        <div class="form-group">
                            <label for="start-date-modal">Data inizio *</label>
                            <input type="date" id="start-date-modal" name="start-date" required>
                        </div>
                        <div class="form-group">
                            <label for="end-date-modal">Data fine *</label>
                            <input type="date" id="end-date-modal" name="end-date" required>
                        </div>
                    </div>
                    
                    <div class="form-group">
                        <label for="participants-modal">Numero partecipanti *</label>
                        <select id="participants-modal" name="participants" required>
                            <option value="">Seleziona</option>
                            <option value="1">1 persona</option>
                            <option value="2">2 persone</option>
                            <option value="3">3 persone</option>
                            <option value="4">4 persone</option>
                            <option value="5">5 persone</option>
                            <option value="6+">6+ persone</option>
                        </select>
                    </div>
                    
                    <div class="form-row">
                        <div class="form-group">
                            <label for="name-modal">Nome e Cognome *</label>
                            <input type="text" id="name-modal" name="name" required>
                        </div>
                        <div class="form-group">
                            <label for="email-modal">Email *</label>
                            <input type="email" id="email-modal" name="email" required>
                        </div>
                    </div>
                    
                    <div class="form-group">
                        <label for="phone-modal">Telefono *</label>
                        <input type="tel" id="phone-modal" name="phone" required>
                    </div>
                    
                    <div class="form-group">
                        <label for="notes-modal">Note aggiuntive</label>
                        <textarea id="notes-modal" name="notes" rows="3" placeholder="Richieste particolari, informazioni aggiuntive..."></textarea>
                    </div>
                    
                    <div class="price-summary">
                        <strong>Prezzo: <span class="price-display">€0</span></strong>
                    </div>
                    
                    <button type="submit" class="btn btn-primary btn-full">Conferma Prenotazione</button>
                </form>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Set minimum dates
    const today = new Date().toISOString().split('T')[0];
    modal.querySelector('#start-date-modal').min = today;
    modal.querySelector('#end-date-modal').min = today;
    
    return modal;
}
// Noleggio page specific JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Initialize filters
    initializeFilters();
    
    // Initialize bike cards
    initializeBikeCards();
    
    // Initialize booking modal
    initializeBookingModal();
    
    // Initialize add-to-cart buttons
    initializeAddToCartButtons();
    
    // Initialize quick-book buttons
    initializeQuickBookButtons();
    
    // Pre-fill form from URL parameters
    prefillFromUrl();
});

// Filter functionality
function initializeFilters() {
    const bikeTypeFilter = document.getElementById('bike-type');
    const priceRangeFilter = document.getElementById('price-range');
    const batteryRangeFilter = document.getElementById('battery-range');
    
    if (bikeTypeFilter) bikeTypeFilter.addEventListener('change', applyFilters);
    if (priceRangeFilter) priceRangeFilter.addEventListener('change', applyFilters);
    if (batteryRangeFilter) batteryRangeFilter.addEventListener('change', applyFilters);
}

function applyFilters() {
    const bikeType = document.getElementById('bike-type')?.value;
    const priceRange = document.getElementById('price-range')?.value;
    const batteryRange = document.getElementById('battery-range')?.value;
    
    const bikeCards = document.querySelectorAll('.bike-card');
    
    bikeCards.forEach(card => {
        let showCard = true;
        
        // Filter by bike type
        if (bikeType && card.dataset.type !== bikeType) {
            showCard = false;
        }
        
        // Filter by price range
        if (priceRange && showCard) {
            const price = parseInt(card.dataset.price);
            const [minPrice, maxPrice] = priceRange.split('-').map(p => p.replace('+', '999'));
            
            if (priceRange.includes('+')) {
                if (price < parseInt(minPrice)) showCard = false;
            } else {
                if (price < parseInt(minPrice) || price > parseInt(maxPrice)) showCard = false;
            }
        }
        
        // Filter by battery range
        if (batteryRange && showCard) {
            const battery = parseInt(card.dataset.battery);
            const [minBattery, maxBattery] = batteryRange.split('-').map(b => b.replace('+', '999'));
            
            if (batteryRange.includes('+')) {
                if (battery < parseInt(minBattery)) showCard = false;
            } else {
                if (battery < parseInt(minBattery) || battery > parseInt(maxBattery)) showCard = false;
            }
        }
        
        // Show/hide card with animation
        if (showCard) {
            card.classList.remove('hidden');
            card.style.animation = 'fadeIn 0.5s ease';
        } else {
            card.classList.add('hidden');
        }
    });
    
    // Show message if no bikes found
    updateNoResultsMessage();
}

function updateNoResultsMessage() {
    const visibleCards = document.querySelectorAll('.bike-card:not(.hidden)');
    let noResultsMessage = document.querySelector('.no-results-message');
    
    if (visibleCards.length === 0) {
        if (!noResultsMessage) {
            noResultsMessage = document.createElement('div');
            noResultsMessage.className = 'no-results-message';
            noResultsMessage.innerHTML = `
                <div style="text-align: center; padding: 3rem; color: #666;">
                    <i class="fas fa-search" style="font-size: 3rem; margin-bottom: 1rem; opacity: 0.5;"></i>
                    <h3>Nessuna e-bike trovata</h3>
                    <p>Prova a modificare i filtri di ricerca</p>
                </div>
            `;
            document.querySelector('.bikes-grid').appendChild(noResultsMessage);
        }
    } else if (noResultsMessage) {
        noResultsMessage.remove();
    }
}

// Bike cards functionality
function initializeBikeCards() {
    // Add to cart buttons
    const addToCartButtons = document.querySelectorAll('.add-to-cart');
    addToCartButtons.forEach(button => {
        button.addEventListener('click', handleAddToCart);
    });
    
    // Quick book buttons
    const quickBookButtons = document.querySelectorAll('.quick-book');
    quickBookButtons.forEach(button => {
        button.addEventListener('click', handleQuickBook);
    });
    
    // Price option selection
    const priceOptions = document.querySelectorAll('.price-option');
    priceOptions.forEach(option => {
        option.addEventListener('click', function() {
            // Remove active class from siblings
            this.parentElement.querySelectorAll('.price-option').forEach(opt => {
                opt.classList.remove('selected');
            });
            // Add active class to clicked option
            this.classList.add('selected');
            
            // Update button data
            const bikeCard = this.closest('.bike-card');
            const addToCartBtn = bikeCard.querySelector('.add-to-cart');
            const quickBookBtn = bikeCard.querySelector('.quick-book');
            
            const duration = this.querySelector('.duration').textContent;
            const price = this.querySelector('.price').textContent.replace('€', '');
            
            addToCartBtn.dataset.duration = duration;
            addToCartBtn.dataset.totalPrice = price;
            quickBookBtn.dataset.duration = duration;
            quickBookBtn.dataset.totalPrice = price;
        });
    });
}

function handleAddToCart(e) {
    const button = e.target.closest('.add-to-cart');
    const bikeCard = button.closest('.bike-card');
    
    const bikeData = {
        id: button.dataset.bike,
        name: button.dataset.name,
        price: parseFloat(button.dataset.price),
        quantity: 1,
        type: 'bike',
        duration: getDurationFromSelection(bikeCard) || 1,
        totalPrice: getTotalPriceFromSelection(bikeCard)
    };
    
    // Add loading state
    button.disabled = true;
    button.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Aggiungendo...';
    
    setTimeout(() => {
        window.EBikeRental.addToCart(bikeData);
        
        // Reset button
        button.disabled = false;
        button.innerHTML = '<i class="fas fa-shopping-cart"></i> Aggiungi al Carrello';
        
        // Add visual feedback
        bikeCard.style.transform = 'scale(1.02)';
        setTimeout(() => {
            bikeCard.style.transform = '';
        }, 200);
    }, 1000);
}

function handleQuickBook(e) {
    const button = e.target.closest('.quick-book');
    const bikeCard = button.closest('.bike-card');
    
    // Open booking modal with pre-filled data
    const bikeName = bikeCard.querySelector('h3').textContent;
    const bikePrice = button.dataset.price;
    const bikeDuration = getDurationFromSelection(bikeCard) || 1;
    
    document.getElementById('bike-selected').value = bikeName;
    document.getElementById('booking-modal').dataset.bikeId = button.dataset.bike;
    document.getElementById('booking-modal').dataset.bikePrice = bikePrice;
    document.getElementById('booking-modal').dataset.bikeDuration = bikeDuration;
    
    window.EBikeRental.openModal('booking-modal');
}

function getDurationFromSelection(bikeCard) {
    const selectedOption = bikeCard.querySelector('.price-option.selected');
    if (selectedOption) {
        const duration = selectedOption.querySelector('.duration').textContent;
        return duration.includes('1 giorno') ? 1 : 
               duration.includes('3 giorni') ? 3 : 
               duration.includes('7 giorni') ? 7 : 1;
    }
    return 1;
}

function getTotalPriceFromSelection(bikeCard) {
    const selectedOption = bikeCard.querySelector('.price-option.selected');
    if (selectedOption) {
        return parseFloat(selectedOption.querySelector('.price').textContent.replace('€', ''));
    }
    return parseFloat(bikeCard.querySelector('.price-option .price').textContent.replace('€', ''));
}

// Booking modal functionality
function initializeBookingModal() {
    const bookingForm = document.getElementById('booking-form');
    if (bookingForm) {
        bookingForm.addEventListener('submit', handleBookingSubmit);
    }
    
    // Update total price when form values change
    const formInputs = document.querySelectorAll('#booking-modal input, #booking-modal select');
    formInputs.forEach(input => {
        input.addEventListener('change', updateBookingTotal);
    });
}

function updateBookingTotal() {
    const modal = document.getElementById('booking-modal');
    const basePrice = parseFloat(modal.dataset.bikePrice) || 0;
    const quantity = parseInt(document.getElementById('quantity')?.value) || 1;
    const startDate = document.getElementById('start-date')?.value;
    const endDate = document.getElementById('end-date')?.value;
    
    let duration = 1;
    if (startDate && endDate) {
        duration = window.EBikeRental.calculateDuration(startDate, endDate);
    }
    
    const totalPrice = basePrice * quantity * duration;
    const totalPriceElement = document.getElementById('total-price');
    if (totalPriceElement) {
        totalPriceElement.textContent = window.EBikeRental.formatPrice(totalPrice);
    }
}

function handleBookingSubmit(e) {
    e.preventDefault();
    
    const form = e.target;
    if (!window.EBikeRental.validateForm(form)) {
        return;
    }
    
    const formData = new FormData(form);
    const bookingData = {
        bike: document.getElementById('bike-selected').value,
        startDate: formData.get('start-date') || document.getElementById('start-date').value,
        endDate: formData.get('end-date') || document.getElementById('end-date').value,
        quantity: formData.get('quantity') || document.getElementById('quantity').value,
        customerName: formData.get('customer-name') || document.getElementById('customer-name').value,
        customerEmail: formData.get('customer-email') || document.getElementById('customer-email').value,
        customerPhone: formData.get('customer-phone') || document.getElementById('customer-phone').value,
        totalPrice: document.getElementById('total-price').textContent
    };
    
    // Submit booking
    submitBooking(bookingData);
}

function submitBooking(bookingData) {
    // Show loading state
    const submitBtn = document.querySelector('#booking-form button[type=\"submit\"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class=\"fas fa-spinner fa-spin\"></i> Elaborando...';
    
    // Simulate API call
    setTimeout(() => {
        // In a real implementation, this would be an actual API call
        console.log('Booking submitted:', bookingData);
        
        // Show success message
        window.EBikeRental.showNotification('Prenotazione inviata con successo! Riceverai una conferma via email.', 'success');
        
        // Close modal
        window.EBikeRental.closeModal('booking-modal');
        
        // Reset form
        document.getElementById('booking-form').reset();
        
        // Reset button
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalText;
        
        // Optionally redirect to confirmation page
        // window.location.href = 'conferma-prenotazione.html';
    }, 2000);
}

// Pre-fill form from URL parameters
function prefillFromUrl() {
    const startDate = window.EBikeRental.getUrlParameter('start');
    const endDate = window.EBikeRental.getUrlParameter('end');
    const bikesCount = window.EBikeRental.getUrlParameter('bikes');
    
    if (startDate) {
        const startInput = document.getElementById('start-date');
        if (startInput) startInput.value = startDate;
    }
    
    if (endDate) {
        const endInput = document.getElementById('end-date');
        if (endInput) endInput.value = endDate;
    }
    
    if (bikesCount) {
        const quantitySelect = document.getElementById('quantity');
        if (quantitySelect) quantitySelect.value = bikesCount;
    }
}

// Initialize add-to-cart buttons specifically for noleggio page
function initializeAddToCartButtons() {
    const addToCartButtons = document.querySelectorAll('.add-to-cart');
    
    addToCartButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            const bikeCard = this.closest('.bike-card');
            const bikeName = bikeCard.querySelector('h3').textContent;
            const bikePrice = parseFloat(this.getAttribute('data-price'));
            const bikeId = this.getAttribute('data-bike');
            
            // Get selected duration from price options
            const selectedPriceOption = bikeCard.querySelector('.price-option.selected');
            let duration = 1;
            
            if (selectedPriceOption) {
                const durationText = selectedPriceOption.querySelector('.duration').textContent;
                duration = parseInt(durationText) || 1;
            }
            
            const item = {
                id: bikeId || bikeName.toLowerCase().replace(/\s+/g, '-'),
                name: bikeName,
                price: bikePrice,
                type: 'bike',
                duration: duration,
                quantity: 1
            };
            
            // Use global cart function
            if (window.EBikeRental && window.EBikeRental.addToCart) {
                window.EBikeRental.addToCart(item);
            }
        });
    });
}

// Initialize quick-book buttons
function initializeQuickBookButtons() {
    const quickBookButtons = document.querySelectorAll('.quick-book');
    
    quickBookButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            const bikeCard = this.closest('.bike-card');
            const bikeName = bikeCard.querySelector('h3').textContent;
            const bikeId = this.getAttribute('data-bike');
            
            // Fill booking modal with bike data
            const bikeSelectedInput = document.getElementById('bike-selected');
            if (bikeSelectedInput) {
                bikeSelectedInput.value = bikeName;
            }
            
            // Open booking modal
            if (window.EBikeRental && window.EBikeRental.openModal) {
                window.EBikeRental.openModal('booking-modal');
            }
        });
    });
}

// Funzioni per la seconda bici
function calculatePrice2() {
    const startDate = document.getElementById('start-date-2').value;
    const endDate = document.getElementById('end-date-2').value;
    
    if (startDate && endDate) {
        const start = new Date(startDate);
        const end = new Date(endDate);
        
        if (end > start) {
            const timeDiff = end.getTime() - start.getTime();
            const days = Math.ceil(timeDiff / (1000 * 3600 * 24));
            
            // Calcolo del prezzo con sconti
            const dailyRate = 40;
            let totalPrice = days * dailyRate;
            let discount = 0;
            
            // Sconti progressivi
            if (days >= 7) {
                discount = totalPrice * 0.15; // 15% per 7+ giorni
            } else if (days >= 4) {
                discount = totalPrice * 0.10; // 10% per 4-6 giorni
            } else if (days >= 2) {
                discount = totalPrice * 0.05; // 5% per 2-3 giorni
            }
            
            const finalPrice = totalPrice - discount;
            
            // Aggiorna l'interfaccia
            document.getElementById('days-count-2').textContent = days;
            document.getElementById('total-price-2').textContent = '€' + finalPrice.toFixed(0);
            
            if (discount > 0) {
                document.getElementById('original-price-2').textContent = totalPrice.toFixed(0);
                document.getElementById('discount-amount-2').textContent = discount.toFixed(0);
                document.getElementById('discount-display-2').style.display = 'block';
            } else {
                document.getElementById('discount-display-2').style.display = 'none';
            }
        } else {
            resetPriceDisplay2();
        }
    } else {
        resetPriceDisplay2();
    }
}

function resetPriceDisplay2() {
    document.getElementById('days-count-2').textContent = '0';
    document.getElementById('total-price-2').textContent = '€0';
    document.getElementById('discount-display-2').style.display = 'none';
}

function addBikeToCart2() {
    const startDate = document.getElementById('start-date-2').value;
    const endDate = document.getElementById('end-date-2').value;
    const bikeSize = document.getElementById('bike-size-2').value;
    const pickupTime = document.getElementById('pickup-time-2').value;
    const returnTime = document.getElementById('return-time-2').value;
    
    if (!startDate || !endDate || !bikeSize || !pickupTime || !returnTime) {
        alert('Per favore, compila tutti i campi obbligatori.');
        return;
    }
    
    const start = new Date(startDate);
    const end = new Date(endDate);
    
    if (end < start) {
        alert('La data di fine non può essere precedente alla data di inizio.');
        return;
    }
    
    // Calcolo del prezzo
    const timeDiff = end.getTime() - start.getTime();
    const days = Math.ceil(timeDiff / (1000 * 3600 * 24));
    const dailyRate = 40;
    let totalPrice = days * dailyRate;
    let discount = 0;
    
    if (days >= 7) {
        discount = totalPrice * 0.15;
    } else if (days >= 4) {
        discount = totalPrice * 0.10;
    } else if (days >= 2) {
        discount = totalPrice * 0.05;
    }
    
    const finalPrice = totalPrice - discount;
    
    // Dati della prenotazione
    const bookingData = {
        id: 'bike-2-' + Date.now(),
        type: 'bike',
        name: 'CUBE Reaction Hybrid 625 (Bici #2)',
        startDate: startDate,
        endDate: endDate,
        days: days,
        size: bikeSize,
        pickupTime: pickupTime,
        returnTime: returnTime,
        price: finalPrice,
        originalPrice: totalPrice,
        discount: discount
    };
    
    // Aggiungi al carrello
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    cart.push(bookingData);
    localStorage.setItem('cart', JSON.stringify(cart));
    
    alert('E-bike aggiunta al carrello con successo!');
    
    // Reindirizza al carrello
    window.location.href = 'carrello.html';
}

// Add fade-in animation styles
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeIn {
        from { opacity: 0; transform: translateY(20px); }
        to { opacity: 1; transform: translateY(0); }
    }
    
    .price-option.selected {
        border-color: #4CAF50 !important;
        background: #f8fff8 !important;
        transform: scale(1.05);
    }
    
    .bike-card {
        transition: transform 0.2s ease;
    }
`;
document.head.appendChild(style);
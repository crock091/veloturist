// Tour page specific JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Initialize tour filters
    initializeTourFilters();
    
    // Initialize category cards
    initializeCategoryCards();
    
    // Initialize tour booking
    initializeTourBooking();
    
    // Pre-fill form from URL parameters
    prefillTourFromUrl();
});

// Tour filter functionality
function initializeTourFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            
            // Add active class to clicked button
            this.classList.add('active');
            
            // Apply filter
            const filterValue = this.dataset.filter;
            filterTours(filterValue);
        });
    });
}

function filterTours(category) {
    const tourCards = document.querySelectorAll('.tour-card-compact, .tour-card');
    
    tourCards.forEach(card => {
        if (category === 'all' || card.dataset.category === category) {
            card.classList.remove('hidden');
            card.style.animation = 'fadeIn 0.5s ease';
        } else {
            card.classList.add('hidden');
        }
    });
    
    // Update no results message
    updateNoToursMessage(category);
}

function updateNoToursMessage(category) {
    const visibleCards = document.querySelectorAll('.tour-card-compact:not(.hidden), .tour-card:not(.hidden)');
    let noToursMessage = document.querySelector('.no-tours-message');
    
    if (visibleCards.length === 0) {
        if (!noToursMessage) {
            noToursMessage = document.createElement('div');
            noToursMessage.className = 'no-tours-message';
            noToursMessage.innerHTML = `
                <div style="text-align: center; padding: 3rem; color: #666;">
                    <i class="fas fa-route" style="font-size: 3rem; margin-bottom: 1rem; opacity: 0.5;"></i>
                    <h3>Nessun tour trovato</h3>
                    <p>Non ci sono tour disponibili per questa categoria</p>
                </div>
            `;
            document.querySelector('.tours-grid').appendChild(noToursMessage);
        }
    } else if (noToursMessage) {
        noToursMessage.remove();
    }
}

// Category cards functionality
function initializeCategoryCards() {
    const categoryCards = document.querySelectorAll('.category-card');
    
    categoryCards.forEach(card => {
        card.addEventListener('click', function() {
            // Remove active class from all cards
            categoryCards.forEach(c => c.classList.remove('active'));
            
            // Add active class to clicked card
            this.classList.add('active');
            
            // Filter tours by category
            const category = this.dataset.category;
            filterTours(category);
            
            // Update filter buttons
            const filterButtons = document.querySelectorAll('.filter-btn');
            filterButtons.forEach(btn => {
                btn.classList.remove('active');
                if (btn.dataset.filter === category) {
                    btn.classList.add('active');
                }
            });
            
            // Scroll to tours section
            document.querySelector('.tours-catalog').scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        });
    });
}

// Tour booking functionality
function initializeTourBooking() {
    // Book tour buttons
    const bookTourButtons = document.querySelectorAll('.book-tour');
    bookTourButtons.forEach(button => {
        button.addEventListener('click', handleTourBooking);
    });
    
    // Tour details buttons
    const detailsButtons = document.querySelectorAll('.tour-details');
    detailsButtons.forEach(button => {
        button.addEventListener('click', handleTourDetails);
    });
    
    // Tour booking form
    const tourBookingForm = document.getElementById('tour-booking-form');
    if (tourBookingForm) {
        tourBookingForm.addEventListener('submit', handleTourBookingSubmit);
    }
    
    // Update tour total when form values change
    const tourFormInputs = document.querySelectorAll('#tour-booking-modal input, #tour-booking-modal select');
    tourFormInputs.forEach(input => {
        input.addEventListener('change', updateTourTotal);
    });
}

function handleTourBooking(e) {
    const button = e.target.closest('.book-tour');
    const tourCard = button.closest('.tour-card-compact') || button.closest('.tour-card');
    
    // Get tour data
    const tourName = tourCard.querySelector('h3').textContent;
    const tourPrice = tourCard.querySelector('.price-main').textContent.replace('€', '').split(' ')[0];
    const tourId = button.dataset.tour;
    
    // Pre-fill modal
    document.getElementById('selected-tour').value = tourName;
    document.getElementById('tour-booking-modal').dataset.tourId = tourId;
    document.getElementById('tour-booking-modal').dataset.tourPrice = tourPrice;
    
    // Open modal - simple approach
    const modal = document.getElementById('tour-booking-modal');
    if (modal) {
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }
}

function handleTourDetails(e) {
    const button = e.target.closest('.tour-details');
    const tourCard = button.closest('.tour-card');
    
    // Create detailed modal or expand card
    // For now, just scroll to the card and highlight it
    tourCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
    
    // Add highlight effect
    tourCard.style.transform = 'scale(1.02)';
    tourCard.style.boxShadow = '0 20px 40px rgba(76, 175, 80, 0.3)';
    
    setTimeout(() => {
        tourCard.style.transform = '';
        tourCard.style.boxShadow = '';
    }, 2000);
    
    window.EBikeRental.showNotification('Scorri verso il basso per vedere tutti i dettagli del tour', 'info');
}

function updateTourTotal() {
    const modal = document.getElementById('tour-booking-modal');
    const basePrice = parseFloat(modal.dataset.tourPrice) || 0;
    const participants = parseInt(document.getElementById('participants')?.value) || 1;
    
    // Apply group discount
    let finalPrice = basePrice;
    if (participants === 6) {
        finalPrice = basePrice * 0.9; // 10% discount for 6+ people
    }
    
    const totalPrice = finalPrice * participants;
    const totalPriceElement = document.getElementById('tour-total-price');
    if (totalPriceElement) {
        totalPriceElement.textContent = window.EBikeRental.formatPrice(totalPrice);
    }
}

function handleTourBookingSubmit(e) {
    e.preventDefault();
    
    const form = e.target;
    if (!window.EBikeRental.validateForm(form)) {
        return;
    }
    
    const formData = new FormData(form);
    const bookingData = {
        tourId: document.getElementById('tour-booking-modal').dataset.tourId,
        tourName: document.getElementById('selected-tour').value,
        tourDate: formData.get('tour-date') || document.getElementById('tour-date').value,
        tourTime: formData.get('tour-time') || document.getElementById('tour-time').value,
        participants: formData.get('participants') || document.getElementById('participants').value,
        contactName: formData.get('contact-name') || document.getElementById('contact-name').value,
        contactEmail: formData.get('contact-email') || document.getElementById('contact-email').value,
        contactPhone: formData.get('contact-phone') || document.getElementById('contact-phone').value,
        specialRequests: formData.get('special-requests') || document.getElementById('special-requests').value,
        totalPrice: document.getElementById('tour-total-price').textContent
    };
    
    // Submit tour booking
    submitTourBooking(bookingData);
}

function submitTourBooking(bookingData) {
    // Show loading state
    const submitBtn = document.querySelector('#tour-booking-form button[type=\"submit\"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class=\"fas fa-spinner fa-spin\"></i> Inviando richiesta...';
    
    // Simulate API call
    setTimeout(() => {
        // In a real implementation, this would be an actual API call
        console.log('Tour booking submitted:', bookingData);
        
        // Show success message
        window.EBikeRental.showNotification('Richiesta di prenotazione tour inviata! Ti contatteremo entro 24 ore per confermare.', 'success');
        
        // Close modal
        window.EBikeRental.closeModal('tour-booking-modal');
        
        // Reset form
        document.getElementById('tour-booking-form').reset();
        
        // Reset button
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalText;
        
        // Add to cart (optional)
        const tourItem = {
            id: bookingData.tourId,
            name: bookingData.tourName,
            price: parseFloat(bookingData.totalPrice.replace('€', '').replace(',', '.')),
            quantity: 1,
            type: 'tour',
            date: bookingData.tourDate,
            participants: bookingData.participants
        };
        
        // Optionally add to cart for checkout later
        // window.EBikeRental.addToCart(tourItem);
        
    }, 2000);
}

// Pre-fill form from URL parameters
function prefillTourFromUrl() {
    const tourDate = window.EBikeRental.getUrlParameter('date');
    const participants = window.EBikeRental.getUrlParameter('participants');
    
    if (tourDate) {
        const dateInput = document.getElementById('tour-date');
        if (dateInput) dateInput.value = tourDate;
    }
    
    if (participants) {
        const participantsSelect = document.getElementById('participants');
        if (participantsSelect) {
            // Map bikes count to participants
            const participantValue = participants === '5+' ? '6+' : participants;
            participantsSelect.value = participantValue;
        }
    }
}

// Tour schedule interaction
function initializeTourSchedule() {
    const scheduleItems = document.querySelectorAll('.timeline-item');
    
    scheduleItems.forEach((item, index) => {
        item.addEventListener('mouseenter', function() {
            this.style.backgroundColor = '#f0f8ff';
            this.style.transform = 'translateX(10px)';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.backgroundColor = '';
            this.style.transform = '';
        });
    });
}

// Initialize on load
document.addEventListener('DOMContentLoaded', function() {
    initializeTourSchedule();
});

// Add tour-specific animations
const tourStyle = document.createElement('style');
tourStyle.textContent = `
    .tour-card {
        transition: all 0.3s ease;
    }
    
    .timeline-item {
        transition: all 0.3s ease;
        padding: 0.5rem;
        border-radius: 5px;
    }
    
    .category-card {
        transition: all 0.3s ease;
    }
    
    .filter-btn {
        transition: all 0.3s ease;
    }
    
    @keyframes tourHighlight {
        0% { transform: scale(1); }
        50% { transform: scale(1.02); }
        100% { transform: scale(1); }
    }
    
    .tour-highlight {
        animation: tourHighlight 1s ease;
    }
`;
document.head.appendChild(tourStyle);
// Contatti page specific JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Initialize contact form
    initializeContactForm();
    
    // Initialize FAQ interactions
    initializeFAQ();
    
    // Add form validation
    setupFormValidation();
});

// Contact form functionality
function initializeContactForm() {
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactFormSubmit);
    }
    
    // Auto-fill subject based on URL parameter
    const urlSubject = window.EBikeRental.getUrlParameter('subject');
    if (urlSubject) {
        const subjectSelect = document.getElementById('contact-subject');
        if (subjectSelect) {
            subjectSelect.value = urlSubject;
        }
    }
}

function handleContactFormSubmit(e) {
    e.preventDefault();
    
    const form = e.target;
    
    // Validate form
    if (!window.EBikeRental.validateForm(form)) {
        return;
    }
    
    // Check privacy consent
    const privacyConsent = document.getElementById('privacy-consent');
    if (!privacyConsent.checked) {
        window.EBikeRental.showNotification('Devi accettare la Privacy Policy per continuare', 'error');
        privacyConsent.focus();
        return;
    }
    
    const formData = new FormData(form);
    const contactData = {
        name: formData.get('name'),
        email: formData.get('email'),
        phone: formData.get('phone'),
        subject: formData.get('subject'),
        message: formData.get('message'),
        privacy: formData.get('privacy'),
        newsletter: formData.get('newsletter'),
        timestamp: new Date().toISOString()
    };
    
    // Submit contact form
    submitContactForm(contactData, form);
}

function submitContactForm(contactData, form) {
    // Show loading state
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Invio in corso...';
    
    // Simulate API call
    setTimeout(() => {
        // In a real implementation, this would be an actual API call
        console.log('Contact form submitted:', contactData);
        
        // Show success message
        showContactSuccess();
        
        // Reset form
        form.reset();
        
        // Reset button
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalText;
        
        // Scroll to success message
        document.querySelector('.form-container').scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
        
    }, 2000);
}

function showContactSuccess() {
    // Remove any existing messages
    const existingMessages = document.querySelectorAll('.form-success, .form-error');
    existingMessages.forEach(msg => msg.remove());
    
    // Create success message
    const successMessage = document.createElement('div');
    successMessage.className = 'form-success';
    successMessage.innerHTML = `
        <i class="fas fa-check-circle"></i>
        <strong>Messaggio inviato con successo!</strong><br>
        Ti risponderemo entro 24 ore all'indirizzo email fornito.
    `;
    
    // Insert before form
    const formContainer = document.querySelector('.contact-form');
    formContainer.parentNode.insertBefore(successMessage, formContainer);
    
    // Show notification
    window.EBikeRental.showNotification('Messaggio inviato con successo!', 'success');
}

// Form validation setup
function setupFormValidation() {
    const form = document.getElementById('contact-form');
    if (!form) return;
    
    // Real-time validation for email
    const emailInput = document.getElementById('contact-email');
    if (emailInput) {
        emailInput.addEventListener('blur', function() {
            if (this.value && !window.EBikeRental.validateEmail(this.value)) {
                this.classList.add('error');
                showFieldError(this, 'Inserisci un indirizzo email valido');
            } else {
                this.classList.remove('error');
                hideFieldError(this);
            }
        });
    }
    
    // Real-time validation for phone
    const phoneInput = document.getElementById('contact-phone');
    if (phoneInput) {
        phoneInput.addEventListener('blur', function() {
            if (this.value && !window.EBikeRental.validatePhone(this.value)) {
                this.classList.add('error');
                showFieldError(this, 'Inserisci un numero di telefono valido');
            } else {
                this.classList.remove('error');
                hideFieldError(this);
            }
        });
    }
    
    // Character counter for message
    const messageTextarea = document.getElementById('contact-message');
    if (messageTextarea) {
        addCharacterCounter(messageTextarea, 1000);
    }
}

function showFieldError(field, message) {
    hideFieldError(field); // Remove any existing error
    
    const errorDiv = document.createElement('div');
    errorDiv.className = 'field-error';
    errorDiv.textContent = message;
    errorDiv.style.cssText = `
        color: #f44336;
        font-size: 0.85rem;
        margin-top: 0.5rem;
        display: flex;
        align-items: center;
        gap: 0.3rem;
    `;
    errorDiv.innerHTML = `<i class="fas fa-exclamation-triangle"></i> ${message}`;
    
    field.parentNode.appendChild(errorDiv);
}

function hideFieldError(field) {
    const existingError = field.parentNode.querySelector('.field-error');
    if (existingError) {
        existingError.remove();
    }
}

function addCharacterCounter(textarea, maxLength) {
    const counter = document.createElement('div');
    counter.className = 'character-counter';
    counter.style.cssText = `
        text-align: right;
        font-size: 0.85rem;
        color: #666;
        margin-top: 0.5rem;
    `;
    
    const updateCounter = () => {
        const remaining = maxLength - textarea.value.length;
        counter.textContent = `${textarea.value.length}/${maxLength} caratteri`;
        
        if (remaining < 100) {
            counter.style.color = '#ff9800';
        } else if (remaining < 0) {
            counter.style.color = '#f44336';
        } else {
            counter.style.color = '#666';
        }
    };
    
    textarea.addEventListener('input', updateCounter);
    textarea.parentNode.appendChild(counter);
    updateCounter();
}

// FAQ functionality
function initializeFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        item.addEventListener('click', function() {
            // Add click effect
            this.style.transform = 'scale(1.02)';
            setTimeout(() => {
                this.style.transform = '';
            }, 200);
            
            // Could expand to show more details
            const answer = this.querySelector('p');
            if (answer.style.display === 'none') {
                answer.style.display = 'block';
                answer.style.animation = 'fadeIn 0.3s ease';
            }
        });
        
        // Add hover effects
        item.addEventListener('mouseenter', function() {
            this.style.boxShadow = '0 10px 25px rgba(0,0,0,0.15)';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.boxShadow = '0 5px 15px rgba(0,0,0,0.1)';
        });
    });
}

// Contact card interactions
document.addEventListener('DOMContentLoaded', function() {
    const contactCards = document.querySelectorAll('.contact-card');
    
    contactCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.boxShadow = '0 15px 35px rgba(0,0,0,0.15)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.boxShadow = '0 10px 30px rgba(0,0,0,0.1)';
        });
    });
});

// Map functionality (placeholder for real map integration)
function initializeMap() {
    // This would integrate with Google Maps, OpenStreetMap, or similar
    const mapContainer = document.querySelector('.map-placeholder');
    
    if (mapContainer) {
        mapContainer.addEventListener('click', function() {
            // Open in Google Maps
            window.open('https://maps.google.com/search/Via+Example+123,+Città', '_blank');
        });
    }
}

document.addEventListener('DOMContentLoaded', initializeMap);

// Auto-scroll to contact form from external links
function checkForContactScroll() {
    const hash = window.location.hash;
    if (hash === '#contact-form') {
        setTimeout(() => {
            document.querySelector('.contact-form-section').scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }, 500);
    }
}

document.addEventListener('DOMContentLoaded', checkForContactScroll);

// Export for external use
window.ContactPage = {
    showContactSuccess,
    submitContactForm,
    initializeContactForm
};
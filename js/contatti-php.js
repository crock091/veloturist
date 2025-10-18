// Contact Form Handler con Backend PHP
document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contact-form');
    
    if (contactForm) {
        // Initialize form
        initializeContactForm();
        
        // Add form validation
        addFormValidation();
        
        // Add character counter for textarea
        addCharacterCounter();
        
        // Add contact methods interaction
        initializeContactMethods();
        
        // Handle form submission
        contactForm.addEventListener('submit', handleContactFormSubmit);
    }
});

function handleContactFormSubmit(e) {
    e.preventDefault();
    
    const form = e.target;
    const formData = new FormData(form);
    
    // Collect form data
    const contactData = {
        nome: formData.get('nome').trim(),
        cognome: formData.get('cognome').trim(),
        email: formData.get('email').trim(),
        telefono: formData.get('telefono').trim(),
        oggetto: formData.get('oggetto'),
        messaggio: formData.get('messaggio').trim(),
        privacy: formData.get('privacy') === 'on'
    };
    
    // Validate form data
    const validationErrors = validateContactForm(contactData);
    if (validationErrors.length > 0) {
        showContactErrors(validationErrors);
        return;
    }
    
    // Submit contact form to PHP backend
    submitContactForm(contactData, form);
}

function submitContactForm(contactData, form) {
    // Show loading state
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Invio in corso...';

    // Prepare FormData for PHP
    const formData = new FormData();
    formData.append('nome', contactData.nome);
    formData.append('cognome', contactData.cognome);
    formData.append('email', contactData.email);
    formData.append('telefono', contactData.telefono);
    formData.append('oggetto', contactData.oggetto);
    formData.append('messaggio', contactData.messaggio);
    formData.append('privacy', contactData.privacy ? '1' : '0');
    
    // Add honeypot field for spam protection
    formData.append('website', ''); // Should always be empty

    // Send to PHP handler
    fetch('../contact-handler.php', {
        method: 'POST',
        body: formData
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            console.log('Contact form submitted successfully:', data);
            
            // Show success message
            showContactSuccess();
            
            // Reset form
            form.reset();
            
            // Show notification
            if (window.EBikeRental && window.EBikeRental.showNotification) {
                window.EBikeRental.showNotification('Messaggio inviato con successo!', 'success');
            }
            
            // Scroll to success message
            setTimeout(() => {
                const successMessage = document.querySelector('.form-success');
                if (successMessage) {
                    successMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }
            }, 100);
            
        } else {
            console.error('Contact form submission failed:', data);
            showContactError(data.message || 'Errore durante l\'invio del messaggio');
            
            // Show specific field errors if available
            if (data.errors && data.errors.length > 0) {
                showContactErrors(data.errors);
            }
        }
    })
    .catch(error => {
        console.error('Network error:', error);
        showContactError('Errore di connessione. Controlla la tua connessione internet e riprova.');
    })
    .finally(() => {
        // Reset button state
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalText;
    });
}

function showContactSuccess() {
    const formContainer = document.querySelector('.form-container');
    const existingMessages = document.querySelectorAll('.form-success, .form-error');
    existingMessages.forEach(msg => msg.remove());

    // Create success message
    const successMessage = document.createElement('div');
    successMessage.className = 'form-success';
    successMessage.innerHTML = `
        <i class="fas fa-check-circle"></i>
        <strong>Messaggio inviato con successo!</strong><br>
        Ti risponderemo al più presto all'indirizzo email fornito.
        Ti invieremo anche una conferma di ricezione.
    `;

    formContainer.parentNode.insertBefore(successMessage, formContainer);

    // Show notification
    if (window.EBikeRental && window.EBikeRental.showNotification) {
        window.EBikeRental.showNotification('Messaggio inviato con successo!', 'success');
    }
}

function showContactError(message) {
    const formContainer = document.querySelector('.form-container');
    const existingMessages = document.querySelectorAll('.form-success, .form-error');
    existingMessages.forEach(msg => msg.remove());

    // Create error message
    const errorMessage = document.createElement('div');
    errorMessage.className = 'form-error';
    errorMessage.innerHTML = `
        <i class="fas fa-exclamation-triangle"></i>
        <strong>Errore nell'invio del messaggio</strong><br>
        ${message}
    `;

    formContainer.parentNode.insertBefore(errorMessage, formContainer);

    // Show notification
    if (window.EBikeRental && window.EBikeRental.showNotification) {
        window.EBikeRental.showNotification('Errore nell\'invio del messaggio', 'error');
    }
}

function showContactErrors(errors) {
    const formContainer = document.querySelector('.form-container');
    const existingMessages = document.querySelectorAll('.form-success, .form-error');
    existingMessages.forEach(msg => msg.remove());

    // Create error message
    const errorMessage = document.createElement('div');
    errorMessage.className = 'form-error';
    errorMessage.innerHTML = `
        <i class="fas fa-exclamation-triangle"></i>
        <strong>Errori di validazione:</strong><br>
        <ul>
            ${errors.map(error => `<li>${error}</li>`).join('')}
        </ul>
    `;

    formContainer.parentNode.insertBefore(errorMessage, formContainer);
}

function validateContactForm(data) {
    const errors = [];
    
    if (!data.nome) {
        errors.push('Il nome è obbligatorio');
    }
    
    if (!data.cognome) {
        errors.push('Il cognome è obbligatorio');
    }
    
    if (!data.email) {
        errors.push('L\'email è obbligatoria');
    } else if (!isValidEmail(data.email)) {
        errors.push('L\'email non è valida');
    }
    
    if (!data.telefono) {
        errors.push('Il telefono è obbligatorio');
    } else if (!isValidPhone(data.telefono)) {
        errors.push('Il telefono non è valido');
    }
    
    if (!data.oggetto) {
        errors.push('L\'oggetto è obbligatorio');
    }
    
    if (!data.messaggio) {
        errors.push('Il messaggio è obbligatorio');
    } else if (data.messaggio.length < 10) {
        errors.push('Il messaggio deve essere di almeno 10 caratteri');
    }
    
    if (!data.privacy) {
        errors.push('Devi accettare la privacy policy');
    }
    
    return errors;
}

function initializeContactForm() {
    // Add focus/blur effects
    const inputs = document.querySelectorAll('.contact-form input, .contact-form textarea, .contact-form select');
    inputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.parentElement.classList.add('focused');
        });
        
        input.addEventListener('blur', function() {
            if (!this.value) {
                this.parentElement.classList.remove('focused');
            }
        });
    });
}

function addFormValidation() {
    // Real-time email validation
    const emailInput = document.getElementById('email');
    if (emailInput) {
        emailInput.addEventListener('blur', function() {
            if (this.value && !isValidEmail(this.value)) {
                this.setCustomValidity('Inserisci un indirizzo email valido');
                this.parentElement.classList.add('error');
            } else {
                this.setCustomValidity('');
                this.parentElement.classList.remove('error');
            }
        });
    }
    
    // Real-time phone validation
    const phoneInput = document.getElementById('telefono');
    if (phoneInput) {
        phoneInput.addEventListener('blur', function() {
            if (this.value && !isValidPhone(this.value)) {
                this.setCustomValidity('Inserisci un numero di telefono valido');
                this.parentElement.classList.add('error');
            } else {
                this.setCustomValidity('');
                this.parentElement.classList.remove('error');
            }
        });
    }
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function isValidPhone(phone) {
    const phoneRegex = /^[\+]?[0-9\s\-\(\)]{8,}$/;
    return phoneRegex.test(phone.trim());
}

function addCharacterCounter() {
    const textarea = document.getElementById('messaggio');
    if (textarea) {
        const maxLength = 1000;
        const counter = document.createElement('div');
        counter.className = 'character-counter';
        counter.textContent = `0 / ${maxLength}`;
        textarea.parentElement.appendChild(counter);
        
        const updateCounter = () => {
            const currentLength = textarea.value.length;
            counter.textContent = `${currentLength} / ${maxLength}`;
            counter.style.color = currentLength > maxLength * 0.9 ? '#ff4444' : '#666';
        };
        
        textarea.addEventListener('input', updateCounter);
        updateCounter();
    }
}

function initializeContactMethods() {
    const methodItems = document.querySelectorAll('.transport-method');
    methodItems.forEach(item => {
        item.addEventListener('click', function() {
            const phone = this.dataset.phone;
            const email = this.dataset.email;
            
            if (phone) {
                window.location.href = `tel:${phone}`;
            } else if (email) {
                window.location.href = `mailto:${email}`;
            }
            
            // Add click animation
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 150);
        });
    });
}

// Export functions for global access
if (typeof window !== 'undefined') {
    window.ContactForm = {
        handleContactFormSubmit,
        submitContactForm,
        showContactSuccess,
        showContactError,
        validateContactForm,
        isValidEmail,
        isValidPhone
    };
}
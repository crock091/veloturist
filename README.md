# VELOTURIST - Sito Web per Noleggio E-Bike

Un sito web completo per il noleggio di biciclette elettriche e tour guidati, ispirato al design e alle funzionalità di velotourist.it.

## 🚀 Caratteristiche Principali

### ✅ Pagine Implementate
- **Homepage** - Hero section, servizi principali, prenotazione rapida
- **Noleggio E-Bike** - Catalogo biciclette con filtri, prezzi e prenotazioni
- **Tour Guidati** - Tour organizzati con guide autorizzate
- **Accessori** - Noleggio accessori aggiuntivi
- **Eventi** - Team building e eventi aziendali
- **Blog** - Articoli e consigli sul cicloturismo
- **Contatti** - Informazioni di contatto e modulo
- **Privacy Policy** - Informazioni sul trattamento dati
- **Termini e Condizioni** - Condizioni di noleggio

### ✅ Funzionalità
- **Design Responsive** - Ottimizzato per desktop, tablet e mobile
- **Sistema di Prenotazione** - Form di prenotazione per e-bike e tour
- **Carrello** - Gestione carrello con localStorage
- **Filtri Avanzati** - Filtraggio per tipo, prezzo, autonomia
- **Modali Interattivi** - Prenotazioni popup
- **Navigazione Mobile** - Menu hamburger responsive
- **Notifiche** - Sistema di notifiche per feedback utente
- **Validazione Form** - Validazione in tempo reale dei moduli
- **SEO Ottimizzato** - Meta tag e struttura SEO-friendly

## 📁 Struttura del Progetto

```
sito-noleggio-ebike/
├── index.html              # Homepage
├── css/
│   ├── style.css           # Stili principali
│   ├── noleggio.css        # Stili pagina noleggio
│   ├── tour.css            # Stili pagina tour
│   └── contatti.css        # Stili pagina contatti
├── js/
│   ├── main.js             # JavaScript principale
│   ├── noleggio.js         # JS pagina noleggio
│   ├── tour.js             # JS pagina tour
│   └── contatti.js         # JS pagina contatti
├── pages/
│   ├── noleggio.html       # Catalogo e-bike
│   ├── tour.html           # Tour guidati
│   ├── accessori.html      # Accessori
│   ├── eventi.html         # Eventi e team building
│   ├── blog.html           # Blog
│   ├── contatti.html       # Contatti
│   ├── privacy.html        # Privacy Policy
│   └── termini.html        # Termini e Condizioni
├── img/                    # Cartella per immagini
└── README.md              # Questo file
```

## 🛠️ Tecnologie Utilizzate

- **HTML5** - Struttura semantica
- **CSS3** - Styling avanzato con Grid e Flexbox
- **JavaScript ES6+** - Interattività e funzionalità dinamiche
- **Font Awesome 6** - Icone
- **LocalStorage** - Persistenza dati carrello
- **CSS Grid & Flexbox** - Layout responsive
- **CSS Animations** - Animazioni fluide

## 🚀 Come Utilizzare

### 1. Aprire il Sito
- Apri `index.html` in un browser web moderno
- Oppure configura un server web locale per una migliore esperienza

### 2. Navigazione
- **Desktop**: Usa il menu di navigazione superiore
- **Mobile**: Clicca l'icona hamburger per aprire il menu

### 3. Prenotazioni
- **E-Bike**: Vai su "Noleggio E-Bike" → Scegli la bici → "Prenota Ora"
- **Tour**: Vai su "Tour Guidati" → Seleziona un tour → "Prenota Tour"
- **Prenotazione Rapida**: Usa il form nella homepage

### 4. Personalizzazione
- Modifica i contenuti nei file HTML
- Personalizza colori e stili nei file CSS
- Aggiungi funzionalità nei file JavaScript

## ⚙️ Configurazione

### Colori Principali
```css
:root {
  --primary-color: #4CAF50;
  --secondary-color: #2c5530;
  --accent-color: #FFD700;
}
```

### Contatti
Modifica le informazioni di contatto in:
- Footer di tutte le pagine
- Pagina contatti (`pages/contatti.html`)
- JavaScript per email e telefono

### Prezzi e Servizi
- Modifica prezzi in `pages/noleggio.html` e `pages/tour.html`
- Aggiorna descrizioni e caratteristiche dei servizi

## 📱 Responsive Design

Il sito è completamente responsive con breakpoint:
- **Desktop**: > 1024px
- **Tablet**: 768px - 1024px
- **Mobile**: < 768px

## 🔧 Funzionalità JavaScript

### Sistema di Prenotazione
```javascript
// Aggiungere al carrello
EBikeRental.addToCart(item);

// Aprire modal prenotazione
EBikeRental.openModal('booking-modal');

// Validare form
EBikeRental.validateForm(formElement);
```

### Notifiche
```javascript
// Mostrare notifica
EBikeRental.showNotification('Messaggio', 'tipo');
```

## 🌟 Funzionalità Avanzate

### Filtri Dinamici
- Filtraggio per tipo di e-bike
- Filtro per fascia di prezzo
- Filtro per autonomia batteria

### Gestione Carrello
- Persistenza con localStorage
- Contatore articoli dinamico
- Calcolo totali automatico

### Validazione Form
- Validazione email in tempo reale
- Controllo campi obbligatori
- Feedback visivo errori

## 🔮 Possibili Miglioramenti

### Backend Integration
- Sistema di prenotazione con database
- Gestione pagamenti online
- Sistema di gestione clienti
- API per disponibilità in tempo reale

### Funzionalità Aggiuntive
- Calendario disponibilità interattivo
- Recensioni e rating
- Sistema di fidelizzazione
- Chat di supporto
- Multi-lingua
- PWA (Progressive Web App)

### Integrazione Mappe
- Google Maps per percorsi
- Geolocalizzazione
- Punti di interesse interattivi

## 📞 Supporto

Per domande o supporto tecnico:
- Email: info@ebikerental.it
- Telefono: +39 123 456 7890

## 📄 Licenza

Questo progetto è stato creato per uso dimostrativo e educativo.

---

**EBike Rental** - La tua avventura su due ruote inizia qui! 🚴‍♂️
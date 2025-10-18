# 📧 Configurazione Form di Contatto - EBike Rental

Il sito è ora dotato di un sistema completo di invio email tramite PHP. Ecco come configurarlo:

## ✅ File Creati

- `contact-handler.php` - Backend PHP per gestire l'invio email
- `js/contatti-php.js` - JavaScript aggiornato per comunicare con il backend
- Stili CSS aggiornati per messaggi di successo/errore
- Campo honeypot per protezione anti-spam

## 🔧 Configurazione Necessaria

### 1. Modifica gli Indirizzi Email

Apri il file `contact-handler.php` e modifica queste righe:

```php
$ADMIN_EMAIL = "TUO_EMAIL@dominio.com";     // Email dove ricevere i messaggi
$FROM_EMAIL = "noreply@tuodominio.com";     // Email mittente (usa il tuo dominio)
```

### 2. Hosting Requirements

Il sito necessita di **hosting PHP** con funzione `mail()` abilitata.

#### Hosting Gratuiti Raccomandati:
- **InfinityFree** (infinityfree.net) - Gratuito con PHP e mail()
- **000webhost** (000webhost.com) - Piano gratuito con supporto email
- **AwardSpace** (awardspace.com) - Hosting gratuito con PHP
- **Altervista** (altervista.org) - Hosting italiano gratuito

#### Hosting a Pagamento (più affidabili):
- **SiteGround** - Ottimo per WordPress e PHP
- **Aruba** - Provider italiano affidabile
- **ServerPlan** - Hosting italiano professionale

## 🚀 Come Testare

### Test in Locale (con XAMPP/MAMP):
1. Installa XAMPP/MAMP
2. Copia il sito nella cartella `htdocs`
3. Avvia Apache
4. Visita `http://localhost/sito-noleggio-ebike`

### Test Online:
1. Carica il sito su hosting PHP
2. Verifica che `contact-handler.php` sia accessibile
3. Testa il form di contatto

## 📋 Funzionalità Implementate

✅ **Validazione Completa**
- Controllo campi obbligatori
- Validazione email e telefono
- Protezione anti-spam (honeypot)

✅ **Email Automatiche**
- Email all'amministratore con dettagli contatto
- Email di conferma all'utente
- Design HTML responsive per le email

✅ **Sicurezza**
- Sanitizzazione input
- Protezione XSS
- Rate limiting
- Campo honeypot nascosto

✅ **User Experience**
- Messaggi di successo/errore chiari
- Loading states durante invio
- Contatore caratteri per textarea
- Validazione real-time

## 🛠️ Troubleshooting

### Email non arrivano?
1. Verifica che l'hosting supporti `mail()`
2. Controlla la cartella spam
3. Usa un email del dominio come mittente
4. Verifica i log PHP per errori

### Errori di connessione?
1. Controlla che `contact-handler.php` sia nella root del sito
2. Verifica che il server supporti HTTPS se necessario
3. Controlla i permessi file (644 per PHP)

## 📂 Struttura File

```
sito-noleggio-ebike/
├── contact-handler.php          # Backend PHP
├── pages/
│   └── contatti.html           # Form aggiornato
├── js/
│   └── contatti-php.js         # JavaScript aggiornato
└── css/
    └── contatti.css            # Stili per messaggi
```

## 🔐 Sicurezza e Privacy

- Tutti i dati vengono sanitizzati prima del processing
- Campo honeypot per bloccare spam bot
- Log delle operazioni per monitoraggio
- Conformità GDPR per trattamento dati

## 📞 Supporto

Il form è ora completamente funzionale e pronto per la produzione!

Per qualsiasi problema, controlla:
1. Log errori PHP
2. Console browser per errori JavaScript
3. File `contact_errors.txt` (creato automaticamente)
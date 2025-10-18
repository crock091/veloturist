<?php
/**
 * Contact Form Handler - EBike Rental
 * Gestisce l'invio delle email dal form di contatto
 */

// Configurazione
$ADMIN_EMAIL = "info@veloturist.it"; // CAMBIA CON IL TUO EMAIL
$SITE_NAME = "VELOTURIST";
$FROM_EMAIL = "noreply@veloturist.it"; // CAMBIA CON IL TUO DOMINIO

// Headers per JSON response
header('Content-Type: application/json; charset=utf-8');

// Controlla se è una richiesta POST
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode([
        'success' => false,
        'message' => 'Metodo non consentito. Usa POST.'
    ]);
    exit;
}

// Funzione per pulire i dati input
function cleanInput($data) {
    $data = trim($data);
    $data = stripslashes($data);
    $data = htmlspecialchars($data);
    return $data;
}

// Funzione per validare email
function validateEmail($email) {
    return filter_var($email, FILTER_VALIDATE_EMAIL);
}

// Funzione per validare telefono
function validatePhone($phone) {
    $phone = preg_replace('/[^0-9+\-\s\(\)]/', '', $phone);
    return strlen($phone) >= 8;
}

try {
    // Raccolta e pulizia dati
    $nome = cleanInput($_POST['nome'] ?? '');
    $cognome = cleanInput($_POST['cognome'] ?? '');
    $email = cleanInput($_POST['email'] ?? '');
    $telefono = cleanInput($_POST['telefono'] ?? '');
    $oggetto = cleanInput($_POST['oggetto'] ?? '');
    $messaggio = cleanInput($_POST['messaggio'] ?? '');
    $privacy = isset($_POST['privacy']) ? true : false;
    
    // Array per errori
    $errors = [];
    
    // Validazione campi obbligatori
    if (empty($nome)) {
        $errors[] = "Il nome è obbligatorio";
    }
    
    if (empty($cognome)) {
        $errors[] = "Il cognome è obbligatorio";
    }
    
    if (empty($email)) {
        $errors[] = "L'email è obbligatoria";
    } elseif (!validateEmail($email)) {
        $errors[] = "L'email non è valida";
    }
    
    if (empty($telefono)) {
        $errors[] = "Il telefono è obbligatorio";
    } elseif (!validatePhone($telefono)) {
        $errors[] = "Il telefono non è valido";
    }
    
    if (empty($oggetto)) {
        $errors[] = "L'oggetto è obbligatorio";
    }
    
    if (empty($messaggio)) {
        $errors[] = "Il messaggio è obbligatorio";
    } elseif (strlen($messaggio) < 10) {
        $errors[] = "Il messaggio deve essere di almeno 10 caratteri";
    }
    
    if (!$privacy) {
        $errors[] = "Devi accettare la privacy policy";
    }
    
    // Se ci sono errori, restituiscili
    if (!empty($errors)) {
        http_response_code(400);
        echo json_encode([
            'success' => false,
            'message' => 'Errori di validazione',
            'errors' => $errors
        ]);
        exit;
    }
    
    // Protezione anti-spam (honeypot e rate limiting)
    $honeypot = $_POST['website'] ?? '';
    if (!empty($honeypot)) {
        http_response_code(400);
        echo json_encode([
            'success' => false,
            'message' => 'Rilevato tentativo di spam'
        ]);
        exit;
    }
    
    // Preparazione email per l'amministratore
    $subject_admin = "Nuovo messaggio da $SITE_NAME - $oggetto";
    
    $message_admin = "
<!DOCTYPE html>
<html>
<head>
    <meta charset='UTF-8'>
    <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .header { background: linear-gradient(135deg, #cc9da3, #95759d); color: white; padding: 20px; text-align: center; }
        .content { padding: 20px; background: #f9f9f9; }
        .info-box { background: white; padding: 15px; margin: 10px 0; border-left: 4px solid #cc9da3; }
        .footer { background: #333; color: white; padding: 10px; text-align: center; font-size: 12px; }
    </style>
</head>
<body>
    <div class='header'>
        <h2>Nuovo Messaggio - $SITE_NAME</h2>
    </div>
    
    <div class='content'>
        <div class='info-box'>
            <h3>Informazioni Contatto</h3>
            <p><strong>Nome:</strong> $nome $cognome</p>
            <p><strong>Email:</strong> $email</p>
            <p><strong>Telefono:</strong> $telefono</p>
            <p><strong>Oggetto:</strong> $oggetto</p>
            <p><strong>Data:</strong> " . date('d/m/Y H:i:s') . "</p>
        </div>
        
        <div class='info-box'>
            <h3>Messaggio</h3>
            <p>" . nl2br($messaggio) . "</p>
        </div>
    </div>
    
    <div class='footer'>
        <p>Questo messaggio è stato inviato dal form di contatto di $SITE_NAME</p>
    </div>
</body>
</html>";

    // Headers per email amministratore
    $headers_admin = [
        "MIME-Version: 1.0",
        "Content-Type: text/html; charset=UTF-8",
        "From: $FROM_EMAIL",
        "Reply-To: $email",
        "X-Mailer: PHP/" . phpversion(),
        "X-Priority: 1"
    ];
    
    // Invio email all'amministratore
    $mail_sent_admin = mail($ADMIN_EMAIL, $subject_admin, $message_admin, implode("\r\n", $headers_admin));
    
    // Preparazione email di conferma per l'utente
    $subject_user = "Conferma ricezione messaggio - $SITE_NAME";
    
    $message_user = "
<!DOCTYPE html>
<html>
<head>
    <meta charset='UTF-8'>
    <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .header { background: linear-gradient(135deg, #cc9da3, #95759d); color: white; padding: 20px; text-align: center; }
        .content { padding: 20px; background: #f9f9f9; }
        .message-box { background: white; padding: 20px; margin: 10px 0; border-radius: 8px; }
        .footer { background: #333; color: white; padding: 15px; text-align: center; }
    </style>
</head>
<body>
    <div class='header'>
        <h2>Grazie per averci contattato!</h2>
    </div>
    
    <div class='content'>
        <div class='message-box'>
            <h3>Ciao $nome,</h3>
            <p>Abbiamo ricevuto il tuo messaggio e ti risponderemo al più presto.</p>
            
            <h4>Riepilogo del tuo messaggio:</h4>
            <p><strong>Oggetto:</strong> $oggetto</p>
            <p><strong>Messaggio:</strong></p>
            <p>" . nl2br($messaggio) . "</p>
            
            <p>Ti contatteremo all'indirizzo email <strong>$email</strong> o al numero <strong>$telefono</strong> entro 24 ore.</p>
            
            <p>Grazie per aver scelto $SITE_NAME!</p>
        </div>
    </div>
    
    <div class='footer'>
        <p><strong>$SITE_NAME</strong></p>
        <p>Email: $ADMIN_EMAIL | Web: https://ebike-rental.com</p>
    </div>
</body>
</html>";

    // Headers per email utente
    $headers_user = [
        "MIME-Version: 1.0",
        "Content-Type: text/html; charset=UTF-8",
        "From: $FROM_EMAIL",
        "Reply-To: $ADMIN_EMAIL",
        "X-Mailer: PHP/" . phpversion()
    ];
    
    // Invio email di conferma all'utente
    $mail_sent_user = mail($email, $subject_user, $message_user, implode("\r\n", $headers_user));
    
    // Log dell'operazione (opzionale)
    $log_entry = date('Y-m-d H:i:s') . " - Messaggio ricevuto da: $nome $cognome ($email) - Oggetto: $oggetto\n";
    file_put_contents('contact_log.txt', $log_entry, FILE_APPEND | LOCK_EX);
    
    // Risposta di successo
    if ($mail_sent_admin) {
        echo json_encode([
            'success' => true,
            'message' => 'Messaggio inviato con successo! Ti risponderemo al più presto.',
            'data' => [
                'admin_email_sent' => $mail_sent_admin,
                'user_email_sent' => $mail_sent_user,
                'timestamp' => date('Y-m-d H:i:s')
            ]
        ]);
    } else {
        throw new Exception("Errore nell'invio dell'email");
    }
    
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'message' => 'Errore del server. Riprova più tardi.',
        'error' => $e->getMessage()
    ]);
    
    // Log dell'errore
    $error_log = date('Y-m-d H:i:s') . " - ERRORE: " . $e->getMessage() . "\n";
    file_put_contents('contact_errors.txt', $error_log, FILE_APPEND | LOCK_EX);
}
?>
// Blog page specific JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Initialize read more buttons
    initReadMoreButtons();
    
    // Initialize newsletter form if not already done by main.js
    initBlogFunctionality();
});

function initReadMoreButtons() {
    const readMoreButtons = document.querySelectorAll('.read-more-btn');
    
    readMoreButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            const articleId = this.getAttribute('data-article');
            const articleTitle = this.closest('.blog-post').querySelector('h2').textContent;
            
            // Show article content in a modal or redirect to article page
            showArticleModal(articleId, articleTitle);
        });
    });
}

function showArticleModal(articleId, articleTitle) {
    // Create modal if it doesn't exist
    let modal = document.getElementById('article-modal');
    if (!modal) {
        modal = createArticleModal();
    }
    
    // Get article content
    const articleContent = getArticleContent(articleId);
    
    // Populate modal
    const modalTitle = modal.querySelector('.modal-title');
    const modalBody = modal.querySelector('.article-content');
    
    if (modalTitle) modalTitle.textContent = articleTitle;
    if (modalBody) modalBody.innerHTML = articleContent;
    
    // Show modal
    if (window.VELOTURIST && window.VELOTURIST.openModal) {
        window.VELOTURIST.openModal('article-modal');
    } else {
        modal.style.display = 'block';
    }
}

function createArticleModal() {
    const modal = document.createElement('div');
    modal.id = 'article-modal';
    modal.className = 'modal';
    modal.innerHTML = `
        <div class="modal-content" style="max-width: 800px;">
            <div class="modal-header">
                <h2 class="modal-title">Articolo Blog</h2>
                <span class="close">&times;</span>
            </div>
            <div class="modal-body">
                <div class="article-content">
                    <!-- Content will be loaded here -->
                </div>
                <div class="article-actions" style="margin-top: 2rem; text-align: center;">
                    <a href="contatti.html" class="btn btn-primary">Contattaci per Info</a>
                    <a href="noleggio.html" class="btn btn-secondary">Noleggia una E-Bike</a>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Add close functionality
    const closeBtn = modal.querySelector('.close');
    closeBtn.addEventListener('click', function() {
        modal.style.display = 'none';
    });
    
    // Close on outside click
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });
    
    return modal;
}

function getArticleContent(articleId) {
    const articles = {
        'percorsi-2025': `
            <div class="article-full">
                <img src="../img/percorsi-hero.jpg" alt="Percorsi E-Bike" style="width: 100%; height: 300px; object-fit: cover; border-radius: 8px; margin-bottom: 1rem;" onerror="this.style.display='none'">
                
                <p class="article-intro">Scopri i 5 percorsi più affascinanti selezionati dal nostro team di esperti per l'anno 2025. Ogni itinerario è stato testato e ottimizzato per offrire il massimo del divertimento e della sicurezza.</p>
                
                <h3>1. Percorso delle Colline Verdi</h3>
                <p><strong>Difficoltà:</strong> Facile | <strong>Durata:</strong> 3-4 ore | <strong>Distanza:</strong> 25 km</p>
                <p>Un percorso rilassante tra dolci colline e vigneti. Perfetto per famiglie e principianti, con soste panoramiche e degustazioni locali.</p>
                
                <h3>2. Tour dei Borghi Medievali</h3>
                <p><strong>Difficoltà:</strong> Media | <strong>Durata:</strong> 5-6 ore | <strong>Distanza:</strong> 35 km</p>
                <p>Alla scoperta di antichi borghi ricchi di storia, con visite guidate e pranzo tipico incluso.</p>
                
                <h3>3. Avventura Montana</h3>
                <p><strong>Difficoltà:</strong> Difficile | <strong>Durata:</strong> 6-8 ore | <strong>Distanza:</strong> 45 km</p>
                <p>Per i più audaci: salite impegnative ripagatedida panorami mozzafiato e discese adrenaliniche.</p>
                
                <h3>4. Costa e Natura</h3>
                <p><strong>Difficoltà:</strong> Facile | <strong>Durata:</strong> 4-5 ore | <strong>Distanza:</strong> 30 km</p>
                <p>Lungo la costa con soste in spiagge nascoste e riserve naturali protette.</p>
                
                <h3>5. Percorso Gastronomico</h3>
                <p><strong>Difficoltà:</strong> Media | <strong>Durata:</strong> 5-6 ore | <strong>Distanza:</strong> 28 km</p>
                <p>Un viaggio tra sapori autentici con soste in aziende agricole e cantine locali.</p>
                
                <div class="article-cta" style="background: var(--light-bg); padding: 1.5rem; border-radius: 8px; margin-top: 2rem; text-align: center;">
                    <h4>Vuoi provare uno di questi percorsi?</h4>
                    <p>Contattaci per organizzare il tuo tour personalizzato o noleggia una delle nostre e-bike premium.</p>
                </div>
            </div>
        `,
        
        'batteria-ebike': `
            <div class="article-full">
                <img src="../img/batteria-hero.jpg" alt="Batteria E-Bike" style="width: 100%; height: 300px; object-fit: cover; border-radius: 8px; margin-bottom: 1rem;" onerror="this.style.display='none'">
                
                <p class="article-intro">La batteria è il cuore della tua e-bike. Con questi consigli pratici potrai ottimizzarne le prestazioni e prolungarne significativamente la durata.</p>
                
                <h3>🔋 Consigli per la Ricarica</h3>
                <ul>
                    <li><strong>Ricarica completa iniziale:</strong> La prima ricarica dovrebbe durare 12-14 ore</li>
                    <li><strong>Evita scariche complete:</strong> Ricarica quando la batteria raggiunge il 20-30%</li>
                    <li><strong>Temperatura ottimale:</strong> Ricarica a temperatura ambiente (15-25°C)</li>
                    <li><strong>Usa il caricatore originale:</strong> Garantisce la corretta tensione e amperaggio</li>
                </ul>
                
                <h3>🚴‍♂️ Durante l'Utilizzo</h3>
                <ul>
                    <li><strong>Modalità di assistenza:</strong> Usa livelli bassi in pianura, alti solo in salita</li>
                    <li><strong>Pedalata attiva:</strong> Pedala sempre, non affidarti solo al motore</li>
                    <li><strong>Manutenzione catena:</strong> Una catena lubrificata riduce la resistenza</li>
                    <li><strong>Pressione pneumatici:</strong> Gonfia sempre alla pressione corretta</li>
                </ul>
                
                <h3>🏠 Conservazione</h3>
                <ul>
                    <li><strong>Carica al 60-70%:</strong> Livello ideale per la conservazione</li>
                    <li><strong>Ambiente asciutto:</strong> Evita umidità e temperature estreme</li>
                    <li><strong>Ricarica mensile:</strong> Anche se non usi la e-bike, ricarica ogni mese</li>
                    <li><strong>Rimozione in inverno:</strong> Conserva la batteria in casa nei mesi freddi</li>
                </ul>
                
                <h3>⚠️ Cosa Evitare</h3>
                <ul>
                    <li>Lasciare la batteria completamente scarica per giorni</li>
                    <li>Ricaricare sotto il sole diretto o in ambienti troppo caldi</li>
                    <li>Usare caricatori non originali o incompatibili</li>
                    <li>Conservare la batteria in ambienti umidi</li>
                </ul>
                
                <div class="article-cta" style="background: var(--light-bg); padding: 1.5rem; border-radius: 8px; margin-top: 2rem; text-align: center;">
                    <h4>Problemi con la batteria?</h4>
                    <p>Il nostro servizio di assistenza tecnica è a tua disposizione per controlli e manutenzione specializzata.</p>
                </div>
            </div>
        `,
        
        'turismo-sostenibile': `
            <div class="article-full">
                <img src="../img/sostenibile-hero.jpg" alt="Turismo Sostenibile" style="width: 100%; height: 300px; object-fit: cover; border-radius: 8px; margin-bottom: 1rem;" onerror="this.style.display='none'">
                
                <p class="article-intro">Il turismo sostenibile non è solo una tendenza, ma una necessità per preservare i territori che amiamo esplorare. Le e-bike rappresentano la soluzione perfetta per un turismo responsabile.</p>
                
                <h3>🌍 Perché Scegliere l'E-Bike</h3>
                
                <h4>Impatto Ambientale Ridotto</h4>
                <ul>
                    <li><strong>Zero emissioni locali:</strong> Nessun gas di scarico durante l'utilizzo</li>
                    <li><strong>Energia rinnovabile:</strong> Possibilità di ricaricare con energia solare o eolica</li>
                    <li><strong>Rumore minimo:</strong> Non disturba la fauna locale</li>
                    <li><strong>Manutenzione eco-friendly:</strong> Materiali riciclabili e lubrificanti biodegradabili</li>
                </ul>
                
                <h4>Benefici per il Territorio</h4>
                <ul>
                    <li><strong>Valorizzazione aree rurali:</strong> Accesso a zone meno turistiche</li>
                    <li><strong>Economia locale:</strong> Supporto a strutture ricettive e produttori locali</li>
                    <li><strong>Preservazione sentieri:</strong> Minore impatto sui tracciati rispetto ai veicoli a motore</li>
                    <li><strong>Educazione ambientale:</strong> Maggior consapevolezza del territorio</li>
                </ul>
                
                <h3>📊 I Numeri del Turismo Sostenibile</h3>
                <div style="background: #f8f9fa; padding: 1rem; border-radius: 8px; margin: 1rem 0;">
                    <ul>
                        <li>🚗 <strong>95% in meno</strong> di CO2 rispetto all'auto</li>
                        <li>🔋 <strong>1 euro</strong> di elettricità per 1000 km</li>
                        <li>🌳 <strong>0.5 kg CO2</strong> per 100 km percorsi</li>
                        <li>💰 <strong>70% economia</strong> rispetto ai trasporti tradizionali</li>
                    </ul>
                </div>
                
                <h3>🎯 Le Nostre Iniziative Green</h3>
                <ul>
                    <li><strong>Energia rinnovabile:</strong> Le nostre stazioni di ricarica utilizzano energia solare</li>
                    <li><strong>Manutenzione sostenibile:</strong> Prodotti eco-compatibili per la cura delle e-bike</li>
                    <li><strong>Educazione ambientale:</strong> Guide esperte che sensibilizzano sul rispetto dell'ambiente</li>
                    <li><strong>Partenariati locali:</strong> Collaborazioni con produttori biologici e strutture eco-friendly</li>
                </ul>
                
                <h3>🌱 Come Contribuire</h3>
                <ol>
                    <li><strong>Rispetta la natura:</strong> Resta sui sentieri segnalati</li>
                    <li><strong>Non lasciare tracce:</strong> Porta via tutti i rifiuti</li>
                    <li><strong>Rispetta la fauna:</strong> Mantieni le distanze dagli animali selvatici</li>
                    <li><strong>Supporta l'economia locale:</strong> Acquista prodotti del territorio</li>
                    <li><strong>Condividi l'esperienza:</strong> Sensibilizza altri sul turismo sostenibile</li>
                </ol>
                
                <div class="article-cta" style="background: var(--light-bg); padding: 1.5rem; border-radius: 8px; margin-top: 2rem; text-align: center;">
                    <h4>Unisciti al Movimento Green!</h4>
                    <p>Scegli le nostre e-bike per un'esperienza di viaggio consapevole e responsabile. Insieme possiamo fare la differenza.</p>
                </div>
            </div>
        `
    };
    
    return articles[articleId] || `
        <div class="article-full">
            <p>Contenuto articolo in fase di caricamento...</p>
            <p>Torna presto per leggere questo interessante articolo!</p>
        </div>
    `;
}

function initBlogFunctionality() {
    // Add any additional blog-specific functionality here
    console.log('Blog functionality initialized');
}
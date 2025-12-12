// 1. Affichage de la date et heure actuelles
function updateDateTime() {
    const now = new Date();
    
    // Format français
    const dateTimeFormat = new Intl.DateTimeFormat('fr-FR', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        timeZone: 'Africa/Porto-Novo'
    });
    
    const dateTimeStr = dateTimeFormat.format(now);
    document.getElementById('currentDateTime').textContent = dateTimeStr;
    
    // Date de l'alerte (2 heures plus tôt pour l'exemple)
    const alertDate = new Date(now.getTime() - 2 * 60 * 60 * 1000);
    const alertDateFormat = new Intl.DateTimeFormat('fr-FR', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
    document.getElementById('alertDate').textContent = alertDateFormat.format(alertDate);
    
    // Dernière mise à jour (maintenant)
    document.getElementById('lastUpdate').textContent = dateTimeStr;
    
    // Temps écoulé depuis la détection
    const diffMs = now - alertDate;
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    const diffMinutes = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));
    
    let timeStr = '';
    if (diffHours > 0) {
        timeStr += `${diffHours} heure${diffHours > 1 ? 's' : ''} `;
    }
    timeStr += `${diffMinutes} minute${diffMinutes > 1 ? 's' : ''}`;
    document.getElementById('timeSinceDetection').textContent = timeStr;
}

// Mettre à jour toutes les secondes
updateDateTime();
setInterval(updateDateTime, 1000);

// 2. Bouton d'impression
document.getElementById('printAlert').addEventListener('click', function() {
    // Ajouter une classe pour l'impression
    document.body.classList.add('printing');
    
    // Afficher un message
    const originalText = this.innerHTML;
    this.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i>Préparation de l\'impression...';
    
    // Simuler un délai puis imprimer
    setTimeout(() => {
        window.print();
        
        // Restaurer le texte du bouton
        setTimeout(() => {
            this.innerHTML = originalText;
            document.body.classList.remove('printing');
        }, 1000);
    }, 500);
});

// 3. Gestion du thème (optionnel, car déjà dans la landing)
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark' || (!savedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
    document.documentElement.classList.add('dark');
} else {
    document.documentElement.classList.remove('dark');
}

// 4. Animation d'entrée
document.addEventListener('DOMContentLoaded', function() {
    // Animer l'entrée des éléments
    const elements = document.querySelectorAll('.bg-white, .bg-gray-50, .bg-blue-50, .bg-red-50');
    elements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        }, 100 + index * 100);
    });
    
    // Ajouter un effet de sonnerie d'alerte (optionnel)
    const alertSound = document.createElement('audio');
    alertSound.src = 'https://assets.mixkit.co/sfx/preview/mixkit-alarm-digital-clock-beep-989.mp3';
    alertSound.volume = 0.3;
    
    // Jouer une fois au chargement (optionnel)
    // alertSound.play().catch(e => console.log("Lecture audio bloquée par le navigateur"));
});

// 5. Compteur de clients affectés (animation)
function animateClientCount() {
    const clientElement = document.querySelector('.bg-white:nth-child(2) .text-xl');
    let count = 0;
    const target = 15;
    const duration = 2000; // 2 secondes
    const increment = target / (duration / 50);
    
    const timer = setInterval(() => {
        count += increment;
        if (count >= target) {
            count = target;
            clearInterval(timer);
        }
        clientElement.textContent = Math.floor(count);
    }, 50);
}

// Démarrer l'animation après le chargement
setTimeout(animateClientCount, 1000);
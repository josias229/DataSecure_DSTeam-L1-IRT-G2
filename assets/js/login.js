tailwind.config = {
    darkMode: 'class',
    theme: {
        extend: {
            colors: {
                primary: '#0ea5a4',
                'primary-dark': '#0b8584',
            }
        }
    }
}


// 1. Set current year
document.getElementById('currentYear').textContent = new Date().getFullYear();

// 2. Theme Toggle - CORRECTED
const themeToggle = document.getElementById('themeToggle');
const themeIconMoon = themeToggle.querySelector('.fa-moon');
const themeIconSun = themeToggle.querySelector('.fa-sun');

// Vérifier le thème sauvegardé ou la préférence système
if (localStorage.getItem('theme') === 'dark' || 
    (!localStorage.getItem('theme') && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
    document.documentElement.classList.add('dark');
    themeIconMoon.classList.add('hidden');
    themeIconSun.classList.remove('hidden');
} else {
    document.documentElement.classList.remove('dark');
    themeIconMoon.classList.remove('hidden');
    themeIconSun.classList.add('hidden');
}

themeToggle.addEventListener('click', () => {
    document.documentElement.classList.toggle('dark');
    
    if (document.documentElement.classList.contains('dark')) {
        localStorage.setItem('theme', 'dark');
        themeIconMoon.classList.add('hidden');
        themeIconSun.classList.remove('hidden');
    } else {
        localStorage.setItem('theme', 'light');
        themeIconMoon.classList.remove('hidden');
        themeIconSun.classList.add('hidden');
    }
});

// 3. Toggle Password Visibility
const togglePassword = document.getElementById('togglePassword');
const passwordInput = document.getElementById('password');
const eyeIcon = togglePassword.querySelector('i');

togglePassword.addEventListener('click', () => {
    const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
    passwordInput.setAttribute('type', type);
    
    // Toggle eye icon
    if (type === 'text') {
        eyeIcon.className = 'fas fa-eye-slash';
        togglePassword.setAttribute('title', 'Cacher le mot de passe');
    } else {
        eyeIcon.className = 'fas fa-eye';
        togglePassword.setAttribute('title', 'Afficher le mot de passe');
    }
});

// 4. Form Validation
const loginForm = document.getElementById('loginForm');
const errorMessage = document.getElementById('errorMessage');
const errorText = document.getElementById('errorText');

// Identifiants imposés
const CORRECT_EMAIL = 'esgis@gmail.com';
const CORRECT_PASSWORD = 'demo';

loginForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    const remember = document.getElementById('remember').checked;
    
    // Réinitialiser l'erreur
    errorMessage.classList.add('hidden');
    
    // Valider les champs vides
    if (!email || !password) {
        showError('Veuillez remplir tous les champs');
        return;
    }
    
    // Valider le format email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        showError('Veuillez entrer une adresse email valide');
        return;
    }
    
    // Vérifier les identifiants
    if (email === CORRECT_EMAIL && password === CORRECT_PASSWORD) {
        // Simulation de chargement
        const submitBtn = loginForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i>Connexion en cours...';
        submitBtn.disabled = true;
        
        // Sauvegarder "se souvenir de moi" si coché
        if (remember) {
            localStorage.setItem('rememberEmail', email);
        } else {
            localStorage.removeItem('rememberEmail');
        }
        
        // Redirection après un délai (simulation)
        setTimeout(() => {
            showSuccess('Connexion réussie ! Redirection en cours...');
            setTimeout(() => {
                window.location.href = 'dashboard.html';
            }, 1000);
        }, 1500);
    } else {
        showError('Identifiant ou mot de passe incorrect');
        
        // Effet de secousse sur le formulaire
        loginForm.classList.add('shake-animation');
        setTimeout(() => {
            loginForm.classList.remove('shake-animation');
        }, 500);
    }
});

function showError(message) {
    errorText.textContent = message;
    errorMessage.classList.remove('hidden', 'bg-green-50', 'border-green-200', 'text-green-600', 'dark:bg-green-900/30', 'dark:border-green-800', 'dark:text-green-400');
    errorMessage.classList.add('bg-red-50', 'border-red-200', 'text-red-600', 'dark:bg-red-900/30', 'dark:border-red-800', 'dark:text-red-400');
    
    // Scroll vers l'erreur
    errorMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

function showSuccess(message) {
    errorText.textContent = message;
    errorMessage.classList.remove('hidden', 'bg-red-50', 'border-red-200', 'text-red-600', 'dark:bg-red-900/30', 'dark:border-red-800', 'dark:text-red-400');
    errorMessage.classList.add('bg-green-50', 'border-green-200', 'text-green-600', 'dark:bg-green-900/30', 'dark:border-green-800', 'dark:text-green-400');
}

// 5. Remplissage automatique pour "se souvenir de moi"
document.addEventListener('DOMContentLoaded', () => {
    const savedEmail = localStorage.getItem('rememberEmail');
    if (savedEmail) {
        document.getElementById('email').value = savedEmail;
        document.getElementById('remember').checked = true;
    }
    
    // Pré-remplir pour faciliter les tests (optionnel)
    // document.getElementById('email').value = CORRECT_EMAIL;
    // document.getElementById('password').value = CORRECT_PASSWORD;
});

// Ajouter l'animation de secousse au CSS
const style = document.createElement('style');
style.textContent = `
    .shake-animation {
        animation: shake 0.5s ease-in-out;
    }
    
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
        20%, 40%, 60%, 80% { transform: translateX(5px); }
    }
`;
document.head.appendChild(style);
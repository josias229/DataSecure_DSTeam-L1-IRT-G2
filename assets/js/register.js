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
document.querySelectorAll('.toggle-password').forEach(button => {
    button.addEventListener('click', function() {
        const input = this.parentElement.querySelector('input');
        const type = input.getAttribute('type') === 'password' ? 'text' : 'password';
        input.setAttribute('type', type);
        
        // Toggle eye icon
        const icon = this.querySelector('i');
        if (type === 'text') {
            icon.className = 'fas fa-eye-slash';
            this.setAttribute('title', 'Cacher le mot de passe');
        } else {
            icon.className = 'fas fa-eye';
            this.setAttribute('title', 'Afficher le mot de passe');
        }
    });
});

// 4. Expressions régulières
const NAME_REGEX = /^[A-Za-zÀ-ÿ\s\-']+$/; // Lettres, espaces, tirets et apostrophes
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PASSWORD_REGEX = /^(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]{8,}$/; // Au moins 8 caractères avec un spécial
const PHONE_REGEX = /^[\+]?[0-9\s\-\(\)]{8,}$/; // Format téléphone simple

// 5. Validation en temps réel
function validateField(field, regex, errorElement, errorMessage) {
    const value = field.value.trim();
    
    if (!value) {
        showError(field, errorElement, 'Ce champ est obligatoire');
        return false;
    }
    
    if (!regex.test(value)) {
        showError(field, errorElement, errorMessage);
        return false;
    }
    
    clearError(field, errorElement);
    return true;
}

function showError(field, errorElement, message) {
    field.classList.add('border-red-500', 'dark:border-red-500');
    field.classList.remove('border-gray-300', 'dark:border-gray-600');
    errorElement.textContent = message;
    errorElement.classList.remove('hidden');
}

function clearError(field, errorElement) {
    field.classList.remove('border-red-500', 'dark:border-red-500');
    field.classList.add('border-gray-300', 'dark:border-gray-600');
    errorElement.classList.add('hidden');
}

// 6. Validation spécifique pour chaque champ
const firstName = document.getElementById('firstName');
const lastName = document.getElementById('lastName');
const email = document.getElementById('email');
const phone = document.getElementById('phone');
const password = document.getElementById('password');
const confirmPassword = document.getElementById('confirmPassword');
const conditions = document.getElementById('conditions');

firstName.addEventListener('blur', () => {
    validateField(firstName, NAME_REGEX, document.getElementById('firstNameError'), 
        'Le prénom ne doit contenir que des lettres (pas de chiffres)');
});

lastName.addEventListener('blur', () => {
    validateField(lastName, NAME_REGEX, document.getElementById('lastNameError'), 
        'Le nom ne doit contenir que des lettres (pas de chiffres)');
});

email.addEventListener('blur', () => {
    validateField(email, EMAIL_REGEX, document.getElementById('emailError'), 
        'Veuillez entrer une adresse email valide');
});

phone.addEventListener('blur', () => {
    validateField(phone, PHONE_REGEX, document.getElementById('phoneError'), 
        'Veuillez entrer un numéro de téléphone valide');
});

// 7. Validation du mot de passe avec indicateur de force
password.addEventListener('input', function() {
    const value = this.value;
    const strengthBar = document.getElementById('passwordStrengthBar');
    const strengthText = document.getElementById('passwordStrength');
    
    // Calcul de la force
    let strength = 0;
    let className = 'weak';
    let text = 'Faible';
    let colorClass = 'bg-red-500';
    
    if (value.length >= 8) strength++;
    if (/[A-Z]/.test(value)) strength++;
    if (/[0-9]/.test(value)) strength++;
    if (/[!@#$%^&*]/.test(value)) strength++;
    
    if (strength === 1) {
        className = 'weak';
        text = 'Faible';
        colorClass = 'bg-red-500';
    } else if (strength === 2) {
        className = 'medium';
        text = 'Moyen';
        colorClass = 'bg-yellow-500';
    } else if (strength === 3) {
        className = 'strong';
        text = 'Fort';
        colorClass = 'bg-green-500';
    } else if (strength >= 4) {
        className = 'very-strong';
        text = 'Très fort';
        colorClass = 'bg-primary';
    }
    
    // Mise à jour de l'interface
    strengthBar.className = `${colorClass} h-2 rounded-full ${className}`;
    strengthBar.style.width = className === 'weak' ? '25%' : 
                              className === 'medium' ? '50%' : 
                              className === 'strong' ? '75%' : '100%';
    strengthText.textContent = text;
    strengthText.className = `text-xs font-medium ${
        className === 'weak' ? 'text-red-500' :
        className === 'medium' ? 'text-yellow-500' :
        className === 'strong' ? 'text-green-500' :
        'text-primary'
    }`;
    
    // Validation regex
    validatePassword();
});

password.addEventListener('blur', validatePassword);

function validatePassword() {
    const value = password.value;
    const errorElement = document.getElementById('passwordError');
    
    if (!value) {
        showError(password, errorElement, 'Le mot de passe est obligatoire');
        return false;
    }
    
    if (!PASSWORD_REGEX.test(value)) {
        showError(password, errorElement, 
            'Le mot de passe doit contenir au moins 8 caractères dont un caractère spécial (!@#$%^&*)');
        return false;
    }
    
    clearError(password, errorElement);
    return true;
}

// 8. Validation de la confirmation du mot de passe
confirmPassword.addEventListener('input', validatePasswordConfirmation);

function validatePasswordConfirmation() {
    const passwordValue = password.value;
    const confirmValue = confirmPassword.value;
    const errorElement = document.getElementById('confirmPasswordError');
    
    if (!confirmValue) {
        showError(confirmPassword, errorElement, 'Veuillez confirmer votre mot de passe');
        return false;
    }
    
    if (passwordValue !== confirmValue) {
        showError(confirmPassword, errorElement, 'Les mots de passe ne correspondent pas');
        return false;
    }
    
    clearError(confirmPassword, errorElement);
    return true;
}

// 9. Gestion du message global
function showGlobalMessage(message, type = 'error') {
    const globalMessage = document.getElementById('globalMessage');
    const globalMessageText = document.getElementById('globalMessageText');
    
    globalMessageText.textContent = message;
    globalMessage.classList.remove('hidden');
    
    // Définir les classes selon le type
    const baseClasses = type === 'error' ? 
        'bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-800 text-red-600 dark:text-red-400' :
        'bg-green-50 dark:bg-green-900/30 border border-green-200 dark:border-green-800 text-green-600 dark:text-green-400';
    
    globalMessage.className = `p-4 rounded-lg text-sm ${baseClasses}`;
    
    // Scroll vers le message
    globalMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

function hideGlobalMessage() {
    document.getElementById('globalMessage').classList.add('hidden');
}

// 10. Soumission du formulaire
const registerForm = document.getElementById('registerForm');

registerForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Valider tous les champs
    const isFirstNameValid = validateField(firstName, NAME_REGEX, 
        document.getElementById('firstNameError'), 'Le prénom ne doit contenir que des lettres');
    
    const isLastNameValid = validateField(lastName, NAME_REGEX, 
        document.getElementById('lastNameError'), 'Le nom ne doit contenir que des lettres');
    
    const isEmailValid = validateField(email, EMAIL_REGEX, 
        document.getElementById('emailError'), 'Veuillez entrer une adresse email valide');
    
    const isPhoneValid = validateField(phone, PHONE_REGEX, 
        document.getElementById('phoneError'), 'Veuillez entrer un numéro de téléphone valide');
    
    const isPasswordValid = validatePassword();
    const isConfirmPasswordValid = validatePasswordConfirmation();
    
    // Valider les champs obligatoires simples
    const civility = document.getElementById('civility');
    const company = document.getElementById('company');
    const sector = document.getElementById('sector');
    
    let isCivilityValid = true;
    let isCompanyValid = true;
    let isSectorValid = true;
    
    if (!civility.value) {
        showError(civility, document.getElementById('civilityError'), 'Veuillez sélectionner une civilité');
        isCivilityValid = false;
    } else {
        clearError(civility, document.getElementById('civilityError'));
    }
    
    if (!company.value.trim()) {
        showError(company, document.getElementById('companyError'), 'Le nom de la société est obligatoire');
        isCompanyValid = false;
    } else {
        clearError(company, document.getElementById('companyError'));
    }
    
    if (!sector.value) {
        showError(sector, document.getElementById('sectorError'), 'Veuillez sélectionner un secteur d\'activité');
        isSectorValid = false;
    } else {
        clearError(sector, document.getElementById('sectorError'));
    }
    
    // Valider les conditions
    let isConditionsValid = true;
    if (!conditions.checked) {
        document.getElementById('conditionsError').textContent = 'Vous devez accepter les conditions d\'utilisation';
        document.getElementById('conditionsError').classList.remove('hidden');
        isConditionsValid = false;
    } else {
        document.getElementById('conditionsError').classList.add('hidden');
    }
    
    // Vérifier si tout est valide
    const isValid = isFirstNameValid && isLastNameValid && isEmailValid && 
                   isPhoneValid && isPasswordValid && isConfirmPasswordValid &&
                   isCivilityValid && isCompanyValid && isSectorValid && isConditionsValid;
    
    if (!isValid) {
        showGlobalMessage('Veuillez corriger les erreurs dans le formulaire', 'error');
        
        // Effet de secousse
        registerForm.classList.add('shake-animation');
        setTimeout(() => {
            registerForm.classList.remove('shake-animation');
        }, 500);
        
        return;
    }
    
    // Simuler l'inscription
    const submitBtn = registerForm.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i>Création du compte...';
    submitBtn.disabled = true;
    
    // Simulation d'un délai d'inscription
    setTimeout(() => {
        showGlobalMessage('🎉 Compte créé avec succès ! Redirection vers la page de connexion...', 'success');
        
        // Réinitialiser le formulaire
        registerForm.reset();
        
        // Redirection après délai
        setTimeout(() => {
            window.location.href = 'login.html';
        }, 2000);
        
        // Réactiver le bouton
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
    }, 2000);
});

// 11. Animation de secousse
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